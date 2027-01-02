import express from 'express';
import path from 'path';
const router = express.Router();

// sending home page
// router.set('view engine', 'ejs');
const homePagePath = path.join(path.resolve(), "views", "home.ejs");

router.get("/", (req, res) => {
    res.render(homePagePath);
});


export default router;