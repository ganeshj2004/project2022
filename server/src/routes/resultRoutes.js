const express = require("express");
const router = express.Router();
const resultController = require("../controllers/resultController");
const studentController = require("../controllers/studentController");

router.get("/students", studentController.getStudents);
router.get("/exams", studentController.getExams);
router.get("/subjects", studentController.getSubjects);
router.get("/circulars", studentController.getCirculars);
router.post("/circular", studentController.insertCircular);
router.get("/classes", studentController.getclasses);

router.post("/mark", studentController.markAttendance);

// Get class attendance for a date
router.get("/class", studentController.getAttendanceByClassAndDate);

// Get student attendance summary
router.get(
  "/student/:studentId",
  studentController.getStudentAttendanceSummary
);

router.post("/save", resultController.insertOrUpdateResult);
router.post("/history", resultController.getStudentResultHistory);

module.exports = router;
