const pool = require("../db");

//create courses
exports.createCourse = async (req, res) => {
  const { title, description } = req.body;
  const teacherId = req.user.id;  // from auth middleware

  try {
    await pool.query(
      "INSERT INTO courses (teacher_id, title, description) VALUES (?, ?, ?)",
      [teacherId, title, description]
    );

    res.status(201).json({ message: "Course created successfully" });
  } catch (err) {
    console.error("Error creating course:", err);
    res.status(500).json({ error: "Failed to create course" });
  }
};

// create units within a course
exports.createUnit = async (req, res) => {
  const { courseId } = req.params;
  const { title } = req.body;

  try {
    await pool.query(
      "INSERT INTO units (course_id, title) VALUES (?, ?)",
      [courseId, title]
    );

    res.status(201).json({ message: "Unit added successfully" });
  } catch (err) {
    console.error("Error adding unit:", err);
    res.status(500).json({ error: "Failed to add unit" });
  }
};

//create concepts within unit with scripted status
exports.createConcept = async (req, res) => {
  const { unitId } = req.params;
  const { title, description, script } = req.body;

  try {
    await pool.query(
      `INSERT INTO concepts 
      (unit_id, title, description, script, status)
      VALUES (?, ?, ?, ?, 'Scripted')`,
      [unitId, title, description, script]
    );

    res.status(201).json({ message: "Concept created and marked as Scripted" });
  } catch (err) {
    console.error("Error creating concept:", err);
    res.status(500).json({ error: "Failed to create concept" });
  }
};

// mark concept as scripted
exports.markScripted = async (req, res) => {
  const { conceptId } = req.params;

  try {
    await pool.query(
      "UPDATE concepts SET status = 'Scripted' WHERE id = ?",
      [conceptId]
    );

    res.json({ message: "Concept marked as Scripted" });
  } catch (err) {
    console.error("Error updating concept status:", err);
    res.status(500).json({ error: "Failed to update status" });
  }
};

//review concept: approve (publish) or request revisions
exports.reviewConcept = async (req, res) => {
  const { conceptId } = req.params;
  const { action, notes } = req.body;

  try {
    if (action === "approve") {
      await pool.query(
        `UPDATE concepts 
         SET status='Published', finalized=1, teacher_notes=? 
         WHERE id=?`,
        [notes || "", conceptId]
      );

      return res.json({ message: "Concept approved and published" });
    }

    if (action === "revise") {
      await pool.query(
        `UPDATE concepts 
         SET status='Editing', teacher_notes=? 
         WHERE id=?`,
        [notes || "", conceptId]
      );

      return res.json({ message: "Revisions requested" });
    }

    return res.status(400).json({ error: "Invalid action" });
  } catch (err) {
    console.error("Error reviewing concept:", err);
    res.status(500).json({ error: "Failed to review concept" });
  }
};

//teacjer dashboard: list courses with concept status counts
exports.dashboard = async (req, res) => {
  const teacherId = req.user.id;

  try {
    const [courses] = await pool.query(
      "SELECT * FROM courses WHERE teacher_id = ?",
      [teacherId]
    );

    for (let course of courses) {
      const [units] = await pool.query(
        "SELECT id FROM units WHERE course_id = ?",
        [course.id]
      );

      let totalConcepts = 0;
      let statusCount = {};

      for (let unit of units) {
        const [concepts] = await pool.query(
          "SELECT status FROM concepts WHERE unit_id = ?",
          [unit.id]
        );

        totalConcepts += concepts.length;

        concepts.forEach((c) => {
          statusCount[c.status] = (statusCount[c.status] || 0) + 1;
        });
      }

      course.totalConcepts = totalConcepts;
      course.statusCount = statusCount;
    }

    res.json({ courses });
  } catch (err) {
    console.error("Error loading dashboard:", err);
    res.status(500).json({ error: "Failed to load dashboard" });
  }
};

//get detailed course view with units and concepts
exports.getCourseDetails = async (req, res) => {
  const { courseId } = req.params;

  try {
    const [[course]] = await pool.query(
      "SELECT * FROM courses WHERE id = ?",
      [courseId]
    );

    if (!course) return res.status(404).json({ error: "Course not found" });

    const [units] = await pool.query(
      "SELECT * FROM units WHERE course_id = ?",
      [courseId]
    );

    // Attach concepts to each unit
    for (let unit of units) {
      const [concepts] = await pool.query(
        "SELECT * FROM concepts WHERE unit_id = ?",
        [unit.id]
      );

      unit.concepts = concepts;
    }

    res.json({ course, units });
  } catch (err) {
    console.error("Error fetching course details:", err);
    res.status(500).json({ error: "Failed to fetch course details" });
  }
};