import express from 'express';
import studentRoutes from './routes/studentRouter.js';
import teacherRoutes from './routes/teacherRoutes.js';

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
    console.log(typeof(req));
    // res.json(req)
    res.send(req)

    // res.send("Welcome to the Student Management API");
})
app.use("/students", studentRoutes);
app.use("/teachers", teacherRoutes);

app.listen(5000, () => {
    console.log('Server is running on port 5000');
});