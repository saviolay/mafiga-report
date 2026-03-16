async function loginStudent(){

let code = document.getElementById("studentCode").value;
let pass = document.getElementById("studentPass").value;

let response = await fetch("students.json");
let students = await response.json();

let student = students.find(s => s.code === code && s.password === pass);

if(student){

localStorage.setItem("studentData", JSON.stringify(student));
localStorage.setItem("allStudents", JSON.stringify(students));

window.location.href="dashboard.html";

}else{

alert("Student code au password sio sahihi");

}

}