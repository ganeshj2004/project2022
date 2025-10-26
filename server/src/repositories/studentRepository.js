const pool = require("../../config/db");

const studentRepository = {
  getStudents: async () => {
    try {
      query = "CALL SP_GET_ALL_STUDENTS()";
      const [rows] = await pool.query(query);
      return rows[0];
    } catch (err) {
      console.error("Error fetching students:", err);
      throw err;
    }
  },
  getExams: async () => {
    try {
      query = "CALL SP_GET_ALL_EXAMS();";
      const [rows] = await pool.query(query);
      return rows[0];
    } catch (err) {
      console.error("Error fetching Exams:", err);
      throw err;
    }
  },
  getSubjects: async () => {
    try {
      query = "CALL SP_GET_ALL_SUBJECTS();";
      const [rows] = await pool.query(query);
      return rows[0];
    } catch (err) {
      console.error("Error fetching Subjects:", err);
      throw err;
    }
  },
  getCirculars: async () => {
    try {
      query = "CALL SP_GET_ALL_CIRCULARS()";
      const [rows] = await pool.query(query);
      return rows[0];
    } catch (err) {
      console.error("Error fetching Circulars:", err);
      throw err;
    }
  },
  insertCircular: async (
    p_title,
    p_priority,
    p_circular_date,
    p_category,
    p_description,
    p_pdf_path,
    p_published_on,
    p_status
  ) => {
    try {
      query = "CALL SP_INSERT_CIRCULAR(?, ?, ?,?, ?, ?, ?, ?)";
      const [rows] = await pool.query(query, [
        p_title,
        p_priority,
        p_circular_date,
        p_category,
        p_description,
        p_pdf_path,
        p_published_on,
        p_status,
      ]);
      return rows[0];
    } catch (err) {
      console.error("Error inserting Circular:", err);
      throw err;
    }
  },
  insertAttendance: async (
    studentId,
    classId,
    attendanceDate,
    status,
    remarks,
    markedBy
  ) => {
    const [rows] = await pool.query(
      `CALL SP_INSERT_ATTENDANCE(?, ?, ?, ?, ?, ?)`,
      [studentId, classId, attendanceDate, status, remarks, markedBy]
    );
    return rows[0]; // Stored procedure returns message
  },

  getAttendanceByClassAndDate: async (classId, attendanceDate) => {
    const [rows] = await pool.query(
      `CALL SP_GET_ATTENDANCE_BY_CLASS_AND_DATE(?, ?)`,
      [classId, attendanceDate]
    );
    return rows[0]; // Returns attendance records
  },

  getStudentAttendanceSummary: async (studentId) => {
    const [rows] = await pool.query(
      `CALL SP_GET_STUDENT_ATTENDANCE_SUMMARY(?)`,
      [studentId]
    );
    return rows[0]; // Returns summary
  },
  getclasses: async () => {
    try {
      query = "CALL SP_GET_ALL_CLASSES();";
      const [rows] = await pool.query(query);
      return rows[0];
    } catch (err) {
      console.error("Error fetching Classes:", err);
      throw err;
    }
  },
};

module.exports = studentRepository;
