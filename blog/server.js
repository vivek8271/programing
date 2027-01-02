import express from 'express';
import homeRoute from './routers/homeHandler.js';
import editRoute from './routers/editHandler.js';
import createRoute from './routers/createHandler.js';
const app = express();

app.use(express.json());

app.use("/home", homeRoute);
app.use("/edit", editRoute, ()=>{
    console.log("edit route is working");
});
app.use("/create", createRoute);

app.listen(5000, () => {
    console.log('Server is running on port 5000');
});