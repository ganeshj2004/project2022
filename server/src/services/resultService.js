const resultRepository = require("../repositories/resultRepository");

const resultService = {
  insertOrUpdateResult: async (data) => {
    if (!data.student_id || !data.exam_id) {
      throw new Error("Student ID and Exam ID are required.");
    }

    return await resultRepository.insertOrUpdateResult(data);
  },

  getStudentResultHistory: async (register_no, dob) => {
    if (!register_no || !dob) {
      throw new Error("Register number and date of birth are required.");
    }

    return await resultRepository.getStudentResultHistory(register_no, dob);
  },
};

module.exports = resultService;
