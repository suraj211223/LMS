const express = require("express");
const router = express.Router();

const auth = require("../middle-wares/auth");
const role = require("../middle-wares/role");
const teacher = require("../controllers/teacherController");

// teacher routes require authentication and teacher role
router.use(auth);
router.use(role("teacher"));

//teacher functionalities
router.post("/courses", teacher.createCourse);
router.post("/courses/:courseId/units", teacher.createUnit);
router.post("/units/:unitId/concepts", teacher.createConcept);
router.put("/concepts/:conceptId/scripted", teacher.markScripted);
router.put("/concepts/:conceptId/review", teacher.reviewConcept);
router.get("/dashboard", teacher.dashboard);
router.get("/courses/:courseId", teacher.getCourseDetails);

module.exports = router;
