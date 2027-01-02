import express from 'express';
import path from 'path';
import fs from 'fs';

const router = express.Router();

// sending create page
const createPagePath = path.join(path.resolve(), "views", "create.ejs");
const datas = path.join(path.resolve(), "entries", "data.json");

express().set('view engine', 'ejs');

router.get("/", (req, res) => {
    const data = JSON.parse(fs.readFileSync(datas, 'utf8'));
    console.log("Data read from file:", data);
    res.render(createPagePath, {data});
});

router.post("/", (req, res) => {
    const { name, title, content } = req.body;
    const id = Date.now(); // Generate a unique ID based on the current timestamp
    const data = JSON.parse(fs.readFileSync(datas));
    console.log(`New post created: Name - ${name}, Title - ${title}, Content - ${content}`);
    // fs.appendFileSync(datas, JSON.stringify({ id, name, title, content }));
    data.push({ id, name, title, content });
    res.send("Post created successfully!");
});

export default router;