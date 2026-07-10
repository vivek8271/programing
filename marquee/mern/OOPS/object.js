// Q1 . Reference copy

const student1 = {
  name: "Vivek", 
  age: 22,
}

const student2 = student1;

// console.log(student1);
// student2.name = "Rohit";
// console.log(student1);    //student1 is also changed because student2 is a reference to student1
// console.log(student2);  

// Q2. Shallow copy

const employees = {
  name: "vivek",
  department: "IT",
  address: {
    city: "Vadodara",
    state: "Gujarat"
  } 
}

const employee2 ={...employees};  //shallow copy

// employees.department="CSE";
// console.log(employees);
// console.log(employee2);  //employee2 is not changed because it is a shallow copy

// employee2.address.city = "Ahmedabad";  //changing the nested object in employee2
// console.log(employees);  //employees is also changed because employee2 is a shallow copy and the nested object is still a reference to the original object
// console.log(employee2);


// Q3. Deep copy

// create deep copy using structuredClone() method

const employee3 = structuredClone(employees);  //deep copy
console.log(employee3);

const employee4 = JSON.parse(JSON.stringify(employees));  //deep copy

console.log(employee4);