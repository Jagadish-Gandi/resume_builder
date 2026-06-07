const db = require("../config/db");

exports.createFaq = async (req, res) => {
  try {
    const { question, answer } = req.body;

    if (!question || !answer) {
      return res.status(400).json({
        success: false,
        message: "Both question and answer are required",
      });
    }

    const [result] = await db.query(
      "INSERT INTO faqs (question, answer) VALUES (?, ?)",
      [question, answer]
    );

    res.status(201).json({
      success: true,
      message: "FAQ created successfully",
      data: { id: result.insertId, question, answer },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.getAllFaqs = async (req, res) => {
  try {
    const [faqs] = await db.query("SELECT * FROM faqs ORDER BY createdAt DESC");

    res.status(200).json({
      success: true,
      count: faqs.length,
      data: faqs,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.deleteFaqById = async (req, res) => {
  try {
    const [result] = await db.query("DELETE FROM faqs WHERE id = ?", [
      req.params.id,
    ]);

    if (result.affectedRows === 0) {
      return res.status(404).json({ success: false, message: "FAQ not found" });
    }

    res.status(200).json({
      success: true,
      message: "FAQ deleted successfully",
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
