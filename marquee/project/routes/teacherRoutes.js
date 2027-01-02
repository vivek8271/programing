import express from "express";
const router = express.Router();

router.get("/", (req, res) => {
    res.send("Get all students");
});

router.get("/:id", (req, res) => {
    res.send(`Getting student with ID: ${req.params.id}`);
});
router.get("/:id/grades", (req, res) => {
    res.send(`Getting grades for student with ID: ${req.params.id}`);
});


export default router;