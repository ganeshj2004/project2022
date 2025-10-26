const pool = require("../../config/db");

const resultRepository = {
  insertOrUpdateResult: async (params) => {
    const {
      student_id,
      exam_id,
      total_marks,
      percentage,
      grade,
      result_status,
      published_date,
      subject_ids,
      marks_obtained,
      grades,
      remarks,
    } = params;

    const [rows] = await pool.query(
      "CALL SP_INSERT_OR_UPDATE_RESULT(?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
      [
        student_id,
        exam_id,
        total_marks,
        percentage,
        grade,
        result_status,
        published_date,
        JSON.stringify(subject_ids),
        JSON.stringify(marks_obtained),
        JSON.stringify(grades),
        JSON.stringify(remarks),
      ]
    );

    return rows;
  },

  getStudentResultHistory: async (register_no, dob) => {
    const [rows] = await pool.query(
      "CALL SP_GET_STUDENT_RESULT_HISTORY(?, ?)",
      [register_no, dob]
    );
    return rows;
  },
};

module.exports = resultRepository;
