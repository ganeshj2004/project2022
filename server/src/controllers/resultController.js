const resultService = require("../services/resultService");

const resultController = {
  insertOrUpdateResult: async (req, res) => {
    try {
      const result = await resultService.insertOrUpdateResult(req.body);
      res
        .status(200)
        .json({ message: "Result processed successfully", result });
    } catch (err) {
      console.error("Error in insertOrUpdateResult:", err);
      res.status(500).json({ error: err.message });
    }
  },

  getStudentResultHistory: async (req, res) => {
    try {
      const { register_no, dob } = req.body;
      const data = await resultService.getStudentResultHistory(
        register_no,
        dob
      );
      res.status(200).json({ data });
    } catch (err) {
      console.error("Error in getStudentResultHistory:", err);
      res.status(500).json({ error: err.message });
    }
  },
};

module.exports = resultController;
