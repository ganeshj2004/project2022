const studentService = require("../services/studentService");

const studentController = {
  getStudents: async (req, res) => {
    try {
      const result = await studentService.getStudents();
      res.status(200).json(result);
    } catch (err) {
      console.error("Error in studentController(getStudents):", err);
      res.status(500).json({ error: "Internal Server Error" });
    }
  },
  getExams: async (req, res) => {
    try {
      const result = await studentService.getExams();
      res.status(200).json(result);
    } catch (err) {
      console.error("Error in studentController(getExams):", err);
      res.status(500).json({ error: "Internal Server Error" });
    }
  },
  getSubjects: async (req, res) => {
    try {
      const result = await studentService.getSubjects();
      res.status(200).json(result);
    } catch (err) {
      console.error("Error in studentController(getSubjects):", err);
      res.status(500).json({ error: "Internal Server Error" });
    }
  },
  getCirculars: async (req, res) => {
    try {
      const result = await studentService.getCirculars();
      res.status(200).json(result);
    } catch (err) {
      console.error("Error in studentController(getCirculars):", err);
      res.status(500).json({ error: "Internal Server Error" });
    }
  },
  insertCircular: async (req, res) => {
    try {
      const {
        p_title,
        p_priority,
        p_circular_date,
        p_category,
        p_description,
        p_pdf_path,
        p_published_on,
        p_status,
      } = req.body;
      const result = await studentService.insertCircular(
        p_title,
        p_priority,
        p_circular_date,
        p_category,
        p_description,
        p_pdf_path,
        p_published_on,
        p_status
      );
      res.status(200).json(result);
    } catch (err) {
      console.error("Error in studentController(insertCircular):", err);
      res.status(500).json({ error: "Internal Server Error" });
    }
  },
  markAttendance: async (req, res) => {
    try {
      const result = await studentService.markAttendance(req.body);
      res.json(result);
    } catch (err) {
      console.error("Error marking attendance:", err);
      res.status(500).json({ error: err.message });
    }
  },

  getAttendanceByClassAndDate: async (req, res) => {
    try {
      const { classId, date } = req.query;
      const result = await studentService.getAttendanceByClassAndDate(
        classId,
        date
      );
      res.json(result);
    } catch (err) {
      console.error("Error fetching attendance:", err);
      res.status(500).json({ error: err.message });
    }
  },

  getStudentAttendanceSummary: async (req, res) => {
    try {
      const { studentId } = req.params;
      const result = await studentService.getStudentAttendanceSummary(
        studentId
      );
      res.json(result);
    } catch (err) {
      console.error("Error fetching student attendance summary:", err);
      res.status(500).json({ error: err.message });
    }
  },
  getclasses: async (req, res) => {
    try {
      const result = await studentService.getclasses();
      res.status(200).json(result);
    } catch (err) {
      console.error("Error in studentController(getclasses):", err);
      res.status(500).json({ error: "Internal Server Error" });
    }
  },
};

module.exports = studentController;
