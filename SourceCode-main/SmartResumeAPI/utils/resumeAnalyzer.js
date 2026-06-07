const OpenAI = require("openai");
const fs = require("fs");
const pdf = require("pdf-parse");

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

async function extractTextFromPDF(filePath) {
  const dataBuffer = fs.readFileSync(filePath);
  const data = await pdf(dataBuffer);
  return data.text;
}

async function analyzeResume(resumeText) {
  const prompt = `
  Analyze this resume and provide detailed feedback in the following format:
  
  Overall Score: (0-100)
  
  Categories:
  1. Formatting & Layout:
     - Score: (0-100)
     - Feedback: (detailed feedback)
     - Suggestions: [array of specific suggestions]
  2. Grammar & Style:
     - Score: (0-100)
     - Feedback: (detailed feedback)
     - Suggestions: [array of specific suggestions]
  3. ATS Compatibility:
     - Score: (0-100)
     - Feedback: (detailed feedback)
     - Suggestions: [array of specific suggestions]
  4. Keyword Match:
     - Score: (0-100)
     - Feedback: (detailed feedback)
     - Suggestions: [array of specific suggestions]
  
  Resume:
  ${resumeText}
  `;

  const response = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [
      {
        role: "system",
        content:
          "You are a professional resume analyzer. Provide detailed, constructive feedback on resumes.",
      },
      {
        role: "user",
        content: prompt,
      },
    ],
    temperature: 0.3,
  });

  return parseAnalysisResponse(response.choices[0].message.content);
}

function parseAnalysisResponse(text) {
  const result = {
    overallScore: 0,
    analysisScores: [],
  };

  // Extract overall score
  const overallMatch = text.match(/Overall Score:\s*(\d+)/i);
  if (overallMatch) {
    result.overallScore = parseInt(overallMatch[1]);
  }

  // Extract category scores
  const categories = [
    "Formatting & Layout",
    "Grammar & Style",
    "ATS Compatibility",
    "Keyword Match",
  ];

  categories.forEach((category) => {
    const categoryRegex = new RegExp(`${category}:\\s*- Score:\\s*(\\d+)`, "i");
    const feedbackRegex = new RegExp(
      `${category}:[\\s\\S]*?- Feedback:\\s*([\\s\\S]*?)(?=\\n\\s*\\d|\n\\s*$|$)`,
      "i"
    );
    const suggestionsRegex = new RegExp(
      `${category}:[\\s\\S]*?- Suggestions:\\s*\\[([\\s\\S]*?)\\]`,
      "i"
    );

    const scoreMatch = text.match(categoryRegex);
    const feedbackMatch = text.match(feedbackRegex);
    const suggestionsMatch = text.match(suggestionsRegex);

    if (scoreMatch && feedbackMatch) {
      const categoryData = {
        category,
        score: parseInt(scoreMatch[1]),
        feedback: feedbackMatch[1].trim(),
        suggestions: [],
      };

      if (suggestionsMatch) {
        categoryData.suggestions = suggestionsMatch[1]
          .split(",")
          .map((s) => s.trim().replace(/^- /, "").replace(/"/g, ""))
          .filter((s) => s);
      }

      result.analysisScores.push(categoryData);
    }
  });

  return result;
}

module.exports = {
  extractTextFromPDF,
  analyzeResume,
};
