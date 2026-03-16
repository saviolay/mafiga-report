let student = JSON.parse(localStorage.getItem("studentData"));
let students = JSON.parse(localStorage.getItem("allStudents"));

if(!student){
location.href="index.html";
}

document.getElementById("studentName").innerText = student.name;

/* SUBJECT TABLE */

let table = document.querySelector("#marksTable tbody");

let subjects = Object.keys(student.marks);
let marks = Object.values(student.marks);

subjects.forEach((sub,i)=>{

let row = `<tr>
<td>${sub}</td>
<td>${marks[i]}</td>
</tr>`;

table.innerHTML += row;

});


/* SUBJECT GRAPH */

new Chart(document.getElementById("subjectChart"),{

type:"bar",

data:{
labels:subjects,
datasets:[{
label:"Marks",
data:marks
}]
}

});


/* PROGRESS GRAPH */

new Chart(document.getElementById("progressChart"),{

type:"line",

data:{
labels:["Term 1","Term 2","Term 3","Term 4"],
datasets:[{
label:"Progress",
data:student.progress
}]
}

});


/* CALCULATE TOTAL */

function totalMarks(marks){
return Object.values(marks).reduce((a,b)=>a+b,0);
}

students.sort((a,b)=>totalMarks(b.marks)-totalMarks(a.marks));


/* TOP 10 */

let top10=document.getElementById("top10");

students.slice(0,10).forEach(s=>{

let li=document.createElement("li");

li.innerText = s.name+" ("+totalMarks(s.marks)+")";

top10.appendChild(li);

});


/* FAIL LIST */

let fail=document.getElementById("topFail");

students.slice(-5).forEach(s=>{

let li=document.createElement("li");

li.innerText = s.name+" ("+totalMarks(s.marks)+")";

fail.appendChild(li);

});


/* DOWNLOAD RESULT */

document.getElementById("downloadBtn").onclick=function(){

window.print();

}


/* LOGOUT */

document.getElementById("logoutBtn").onclick=function(){

localStorage.clear();
location.href="index.html";

}