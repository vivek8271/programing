const fs = require("fs")
const path = require("path")

const filePath = path.join(__dirname, "student.json")

function readStudentData(){
    try{
        const data = fs.readFileSync(filePath, "utf-8")
        if(data.length==0){
            return []
        }
        return JSON.parse(data)
    }catch(err){
        console.log("Somthing went wrong", err)
        return []
    }
}

function saveStudent(student){
    fs.writeFileSync(filePath, JSON.stringify(student))
}

// 1. ADD

function addStudent(name, university, course){
    const student = readStudentData();
    const newStudent = {
        id: Date.now(),
        name: name,
        university: university,
        course: course
    }
    student.push(newStudent)
    saveStudent(student)
}



function viewStudent(){
    const students = readStudentData();

    if(students.length==0){
        console.log("No student found")
        return
    }

    console.log("-----------Students list-----------")
    students.array.forEach(element => {
        console.log("ID:", element.id)
        console.log("Name:", element.name)
        console.log("University:", element.university)
        console.log("Course:", element.course)
    });
}

function searchStudent(st){
    const student = readStudentData()
    // student.array.forEach(el=>{
        
    // })
    const studentFound = student.find((s)=>{
        s.id==Number(id)
    }) 

    if(!studentFound){
        console.log("Student not found")
        return
    }

    console.log("Student found")
    console.log(studentFound)
}

function updateStudent(id, name, university, course){
    const students = readStudentData();
    const index = students.findIndex((s)=>{
        id==Number(id)
    })

    if(index==-1){
        console.log("Student not found")
        return
    }

    students[index]={
        ...students[index],
        name:name,
        university:university,
        course:course
    }

    saveStudent(students);
    console.log("Student update successfully")

}


function deleteStudent(name, university, course){
    const student = readStudentData()
    const filterStudent = student.filter((s)=>{
        s.id==Number(id)
    })

    if(filterStudent.length==student.length){
        console.log("Student not found")
        return
    }

    saveStudent(filterStudent)
    console.log("Delete successfully!")
}


const operation = process.argv[0]

switch(operation){
    case "add":
        

}