const db = require("../config/db");

async function addSubscription(req, res) {
  const { planName, planType, amount, noOfResumes, features } = req.body;

  if (!planName || amount === undefined || !noOfResumes || !planType) {
    return res.status(400).json({
      error: "planName, amount, planType and noOfResumes are required",
    });
  }

  const conn = await db.getConnection();
  try {
    await conn.beginTransaction();

    const [result] = await conn.query(
      `INSERT INTO subscriptions (planName, planType, amount, noOfResumes) VALUES (?, ?, ?, ?)`,
      [planName, planType, amount, noOfResumes]
    );

    const subscriptionId = result.insertId;

    if (Array.isArray(features) && features.length > 0) {
      const featureRows = features.map((f) => [subscriptionId, f]);
      await conn.query(
        `INSERT INTO subscription_features (subscription_id, feature) VALUES ?`,
        [featureRows]
      );
    }

    await conn.commit();
    res
      .status(201)
      .json({ message: "Subscription created successfully", subscriptionId });
  } catch (error) {
    await conn.rollback();
    console.error("Database error:", error);
    res.status(500).json({ error: "Internal Server Error" });
  } finally {
    conn.release();
  }
}

async function getAllSubscriptions(req, res) {
  try {
    const [subscriptions] = await db.query(`SELECT * FROM subscriptions`);

    for (let sub of subscriptions) {
      const [features] = await db.query(
        `SELECT feature FROM subscription_features WHERE subscription_id = ?`,
        [sub.id]
      );
      sub.features = features.map((f) => f.feature);
    }

    res.status(200).json(subscriptions);
  } catch (error) {
    console.error("Database error:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
}

async function deleteSubscription(req, res) {
  const { id } = req.params;

  try {
    await db.query(
      "DELETE FROM subscription_features WHERE subscription_id = ?",
      [id]
    );

    const result = await db.query("DELETE FROM subscriptions WHERE id = ?", [
      id,
    ]);

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Subscription not found" });
    }

    return res
      .status(200)
      .json({ message: "Subscription deleted successfully" });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
}

async function updateSubscription(req, res) {
  const { id } = req.params;
  const { planName, planType, amount, noOfResumes, features } = req.body;

  const fields = [];
  const values = [];

  if (planName !== undefined) {
    fields.push("planName = ?");
    values.push(planName);
  }
  if (planType !== undefined) {
    fields.push("planType = ?");
    values.push(planType);
  }
  if (amount !== undefined) {
    fields.push("amount = ?");
    values.push(amount);
  }
  if (noOfResumes !== undefined) {
    fields.push("noOfResumes = ?");
    values.push(noOfResumes);
  }

  try {
    await db.query("START TRANSACTION");

    if (fields.length > 0) {
      values.push(id);
      const sql = `UPDATE subscriptions SET ${fields.join(", ")} WHERE id = ?`;
      const result = await db.query(sql, values);
      if (result.affectedRows === 0) {
        await db.query("ROLLBACK");
        return res.status(404).json({ message: "Subscription not found" });
      }
    }

    if (Array.isArray(features)) {
      await db.query(
        "DELETE FROM subscription_features WHERE subscription_id = ?",
        [id]
      );

      if (features.length > 0) {
        const featureValues = features.map((feature) => [id, feature]);
        await db.query(
          "INSERT INTO subscription_features (subscription_id, feature) VALUES ?",
          [featureValues]
        );
      }
    }

    await db.query("COMMIT");

    return res
      .status(200)
      .json({ message: "Subscription updated successfully" });
  } catch (error) {
    await db.query("ROLLBACK");
    return res.status(500).json({ error: error.message });
  }
}

module.exports = {
  addSubscription,
  getAllSubscriptions,
  deleteSubscription,
  updateSubscription,
};
