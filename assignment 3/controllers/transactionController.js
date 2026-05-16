const {
  users,
  transactions,
  alerts
} = require("../data/store");

const createTransaction = (req, res, io) => {

  const {
    txn_id,
    user_id,
    amount,
    location
  } = req.body;

  // Validation
  if (!txn_id || !user_id || !amount || !location) {
    return res.status(400).json({
      message: "All fields are required"
    });
  }

  // Check user
  const user = users.find(
    u => u.user_id === user_id
  );

  if (!user) {
    return res.status(404).json({
      message: "Invalid user_id"
    });
  }

  const timestamp = new Date();

  const transaction = {
    txn_id,
    user_id,
    amount,
    location,
    timestamp
  };

  transactions.push(transaction);

  // Fraud Detection
  let fraudDetected = false;
  let fraudMessage = "";

  // Condition 1
  if (amount > 50000) {
    fraudDetected = true;
    fraudMessage = "High amount transaction detected";
  }

  // Find last transaction
  const userTransactions = transactions.filter(
    t => t.user_id === user_id
  );

  if (userTransactions.length > 1) {

    const lastTransaction =
      userTransactions[userTransactions.length - 2];

    if (lastTransaction.location !== location) {
      fraudDetected = true;
      fraudMessage =
        "Transaction from different location detected";
    }
  }

  // Create alert + emit socket event
  if (fraudDetected) {

    const alert = {
      alert_id: alerts.length + 1,
      txn_id,
      message: fraudMessage
    };

    alerts.push(alert);

    io.to(user_id).emit("fraud_alert", {
      txn_id,
      message: fraudMessage,
      amount,
      location
    });

    console.log("Fraud alert emitted");
  }

  res.status(201).json({
    message: "Transaction created",
    fraudDetected,
    transaction
  });
};

module.exports = {
  createTransaction
};