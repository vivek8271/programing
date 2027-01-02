import express from 'express';
import path from 'path';
const router = express.Router();
// sending edit page
express().set('view engine', 'ejs');

// router.set('view engine', 'ejs');
const editPagePath = path.join(path.resolve(), "views", "edit.ejs");
router.get("/", (req, res) => {
    res.render(editPagePath);
});

export default router;