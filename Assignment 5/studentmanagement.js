const students=[
    {
        id: 1,
        name: "Rahul Patil",
        email: "rahul@gmail.com",
        course: "MERN Stack",
        marks: 85,
        city: "Pune",
        isActive: true
    },
    {
        id: 2,
        name: "Priya Sharma",
        email: "priya@gmail.com",
        course: "Java",
        marks: 92,
        city: "Mumbai",
        isActive: true
    },
    {
        id: 3,
        name: "Amit Deshmukh",
        email: "amit@gmail.com",
        course: "Python",
        marks: 68,
        city: "Pune",
        isActive: false
    },
    {
        id: 4,
        name: "Sneha Joshi",
        email: "sneha@gmail.com",
        course: "MERN Stack",
        marks: 75,
        city: "Nashik",
        isActive: true
    },
    {
        id: 5,
        name: "Rohan Shinde",
        email: "rohan@gmail.com",
        course: "Java",
        marks: 55,
        city: "Mumbai",
        isActive: true
    },
    {
        id: 6,
        name: "Neha Pawar",
        email: "neha@gmail.com",
        course: "Python",
        marks: 88,
        city: "Pune",
        isActive: true
    }
];


console.log("1. All Students");
students.forEach(student => {
    console.log(student);
});



console.log("\n2. Student Name, Email and Course");
const studentdetails=students.map((student)=>{
    return {
        name: student.name,
        email: student.email,
        course: student.course,
    };
});
studentdetails.forEach(student => {
    console.log(student);
});



console.log("\n3. MERN Stack Students");
const mernstudents=students.filter(student=>student.course==="MERN Stack").forEach(student=>{
    console.log(student);
});



console.log("\n4. Students with marks greater than 75");
const highmarks=students.filter(student=>student.marks>75).forEach(student=>{
    console.log(student);
});


console.log("\n5. student whose ID is 3");
const studentid3=students.find(student=>student.id===3);
if (studentid3) {
    console.log(studentid3);
} else {
    console.log("Student with ID 3 not found.");
}


console.log("\n6. students by their marks in descending order");
const sortstudents=students.sort((a,b)=>b.marks-a.marks);
sortstudents.forEach(student=>{
    console.log(student);
});


console.log("\n7.  Display the names of all students in uppercase");
const uppercasenames=students.map(student=>student.name.toUpperCase()).forEach(student=>{
    console.log(student);
});