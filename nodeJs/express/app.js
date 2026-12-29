const express = require("express")
const fs = require("fs")
const path = require("path")

const app = express()
const data = fs.readFileSync(path.join(__dirname, "../index.txt"), "utf-8")

app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(cors())
app.use(helmet())


// middleware

app.use((req, res, next)=>{
    // res.header("Access-Control-Allow-Origin", "*")
    // res.header("Access-Control-Allow-Headers", "Content-Type")
    // res.header("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
    console.log("middleware running")
    next()
})

app.options("/submit", (req, res)=>{
    res.sendStatus(204)
})

app.post("/submit", (req, res)=>{
    console.log(req.body)
    res.json({ message: "data submitted", data: req.body })
})
app.get("/about", (req, res)=>{
    res.send(data)
})

app.get("/contact", (req, res)=>{
    const mobNum = req.query.mob
    const email = req.query.email
    res.json({
        mobile: mobNum,
        email: email
    })
    // res.send("contact page")
})
app.get("/student/:id", (req, res)=>{
    res.send(`student data: ${req.params.id}`)
})

app.get("/", (req, res)=>{
    res.send("home page")
    // res.sendFile(path.join(__dirname, "index.html"))
})

app.use((req, res)=>{
    res.status(404).send("404 page not found")
})


app.listen(5000, ()=>{
    console.log("server running on port 5000")
})