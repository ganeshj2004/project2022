const studentRepository = require("../repositories/studentRepository");

const studentService = {
  getStudents: async () => {
    try {
      const result = await studentRepository.getStudents();
      return result;
    } catch (err) {
      console.error("Error in studentService(getStudents):", err);
      throw err;
    }
  },
  getExams: async () => {
    try {
      const result = await studentRepository.getExams();
      return result;
    } catch (err) {
      console.error("Error in studentService(getExams):", err);
      throw err;
    }
  },
  getSubjects: async () => {
    try {
      const result = await studentRepository.getSubjects();
      return result;
    } catch (err) {
      console.error("Error in studentService(getSubjects):", err);
      throw err;
    }
  },
  getCirculars: async () => {
    try {
      const result = await studentRepository.getCirculars();
      return result;
    } catch (err) {
      console.error("Error in studentService(getCirculars):", err);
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
      const result = await studentRepository.insertCircular(
        p_title,
        p_priority,
        p_circular_date,
        p_category,
        p_description,
        p_pdf_path,
        p_published_on,
        p_status
      );
      return result;
    } catch (err) {
      console.error("Error in studentService(insertCircular):", err);
      throw err;
    }
  },
  markAttendance: async (data) => {
    const { studentId, classId, attendanceDate, status, remarks, markedBy } =
      data;

    if (!studentId || !classId || !attendanceDate || !status) {
      throw new Error("Student ID, Class ID, Date, and Status are required");
    }

    return await studentRepository.insertAttendance(
      studentId,
      classId,
      attendanceDate,
      status,
      remarks || null,
      markedBy || null
    );
  },

  getAttendanceByClassAndDate: async (classId, attendanceDate) => {
    if (!classId || !attendanceDate) {
      throw new Error("Class ID and Attendance Date are required");
    }
    return await studentRepository.getAttendanceByClassAndDate(
      classId,
      attendanceDate
    );
  },

  getStudentAttendanceSummary: async (studentId) => {
    if (!studentId) throw new Error("Student ID is required");
    return await studentRepository.getStudentAttendanceSummary(studentId);
  },
  getclasses: async () => {
    try {
      const result = await studentRepository.getclasses();
      return result;
    } catch (err) {
      console.error("Error in studentService(getclasses):", err);
      throw err;
    }
  },
};

module.exports = studentService;
