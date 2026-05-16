const express = require("express");
const router = express.Router();

const {
  createTransaction
} = require("../controllers/transactionController");

module.exports = (io) => {

  router.post("/", (req, res) =>
    createTransaction(req, res, io)
  );

  return router;
};