const db = require("../config/db");

exports.createPayment = async (req, res) => {
  try {
    const {
      transactionId,
      plan,
      amount,
      noOfResume,
      paymentStatus,
      individualId,
      collegeId,
    } = req.body;

    if (!transactionId || !plan || !amount || !noOfResume) {
      return res.status(400).json({
        success: false,
        message:
          "transactionId, plan, amount, and noOfResume are required fields",
      });
    }

    if ((!individualId && !collegeId) || (individualId && collegeId)) {
      return res.status(400).json({
        success: false,
        message:
          "Either individualId or collegeId must be provided, but not both",
      });
    }

    const validStatuses = ["completed", "failed", "pending"];
    if (paymentStatus && !validStatuses.includes(paymentStatus)) {
      return res.status(400).json({
        success: false,
        message:
          "paymentStatus must be one of: 'completed', 'failed', 'pending'",
      });
    }

    const [existingPayment] = await db.query(
      "SELECT id FROM payments WHERE transactionId = ?",
      [transactionId]
    );

    if (existingPayment.length > 0) {
      return res.status(409).json({
        success: false,
        message: "A payment with this transactionId already exists",
      });
    }

    // Insert the new payment
    const [result] = await db.query(
      `INSERT INTO payments 
       (transactionId, plan, amount, noOfResume, paymentStatus, individualId, collegeId) 
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [
        transactionId,
        plan,
        amount,
        noOfResume,
        paymentStatus || "pending",
        individualId || null,
        collegeId || null,
      ]
    );

    const [payment] = await db.query("SELECT * FROM payments WHERE id = ?", [
      result.insertId,
    ]);

    res.status(201).json({
      success: true,
      message: "Payment created successfully",
      data: payment[0],
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message,
    });
  }
};

exports.getAllPaymentsWithDetails = async (req, res) => {
  try {
    const [payments] = await db.query(`
      SELECT 
        p.id,
        p.transactionId,
        p.plan,
        p.amount,
        p.noOfResume,
        p.paymentStatus,
        p.createdAt,
        i.id as individualId,
        i.firstName as individualFirstName,
        i.lastName as individualLastName,
        i.email as individualEmail,
        i.phone as individualPhone,
        c.id as collegeId,
        c.collegeName as collegeName,
        c.email as collegeEmail,
        c.phone as collegePhone,
        c.noOfStudents as collegeNoOfStudents
      FROM payments p
      LEFT JOIN individuals i ON p.individualId = i.id
      LEFT JOIN colleges c ON p.collegeId = c.id
      ORDER BY p.createdAt DESC
    `);

    // Transform the data to match your original format
    const transformedPayments = payments.map((payment) => {
      let customerDetails = null;
      if (payment.individualId) {
        customerDetails = {
          id: payment.individualId,
          name: `${payment.individualFirstName} ${
            payment.individualLastName || ""
          }`.trim(),
          email: payment.individualEmail,
          phone: payment.individualPhone,
        };
      }

      let collegeDetails = null;
      if (payment.collegeId) {
        collegeDetails = {
          id: payment.collegeId,
          name: payment.collegeName,
          email: payment.collegeEmail,
          phone: payment.collegePhone,
          noOfStudents: payment.collegeNoOfStudents,
        };
      }

      return {
        _id: payment.id,
        transactionId: payment.transactionId,
        plan: payment.plan,
        amount: payment.amount,
        noOfResume: payment.noOfResume,
        paymentStatus: payment.paymentStatus,
        createdAt: payment.createdAt,
        customer: customerDetails,
        college: collegeDetails,
      };
    });

    res.status(200).json({
      success: true,
      count: transformedPayments.length,
      data: transformedPayments,
    });
  } catch (err) {
    console.error("Error fetching payments:", err);
    res.status(500).json({
      success: false,
      error: "Server error while fetching payments",
      message: err.message,
    });
  }
};
