let students = [];
const adminPassword = "admin123"; // change password hapa

// LOGIN
function loginAdmin(){
    let pass = document.getElementById("adminPass").value;
    if(pass === adminPassword){
        localStorage.setItem("adminLogged", "true");
        document.getElementById("loginBox").style.display = "none";
        document.getElementById("adminPanel").style.display = "block";
        loadData();
    } else {
        alert("Password sio sahihi");
    }
}

// LOGOUT
function logoutAdmin(){
    localStorage.removeItem("adminLogged");
    document.getElementById("adminPanel").style.display = "none";
    document.getElementById("loginBox").style.display = "block";
    document.getElementById("adminPass").value = "";
}

// CHECK IF LOGGED IN
window.onload = function(){
    if(localStorage.getItem("adminLogged") === "true"){
        document.getElementById("loginBox").style.display = "none";
        document.getElementById("adminPanel").style.display = "block";
        loadData();
    }
}

// LOAD STUDENTS
async function loadData(){
    try{
        let response = await fetch("students.json");
        students = await response.json();
        showDashboard();
        showStudents();
        loadSelect();
    }catch(err){
        alert("Error loading students.json");
    }
}

// PAGE FUNCTIONS
function showDashboard(){
    document.getElementById("totalStudents").innerText = students.length;
    students.sort((a,b)=>totalMarks(b.marks)-totalMarks(a.marks));
    document.getElementById("topStudent").innerText = students[0]?.name || "-";
    let avg = students.reduce((a,b)=>a+totalMarks(b.marks),0)/students.length;
    document.getElementById("avgMarks").innerText = Math.round(avg);
}

// TOTAL MARKS
function totalMarks(m){ return Object.values(m).reduce((a,b)=>a+b,0); }

// DIVISION SYSTEM
function division(total){
    if(total>=400) return "I";
    if(total>=300) return "II";
    if(total>=200) return "III";
    if(total>=150) return "IV";
    return "0";
}

// SHOW STUDENTS
function showStudents(){
    let table = document.getElementById("studentTable");
    table.innerHTML="";
    students.forEach((s,i)=>{
        let total = totalMarks(s.marks);
        let row = `<tr>
            <td>${s.code}</td>
            <td>${s.name}</td>
            <td>${division(total)}</td>
            <td>
                <button onclick="editStudent(${i})">Edit</button>
                <button onclick="deleteStudent(${i})">Delete</button>
            </td>
        </tr>`;
        table.innerHTML += row;
    });
}

// ADD STUDENT
function addStudent(){
    let code=prompt("Student Code");
    let name=prompt("Student Name");
    let pass=prompt("Password");
    students.push({
        code:code,
        password:pass,
        name:name,
        marks:{Math:0,English:0,Science:0,Geography:0,History:0},
        progress:[0,0,0,0]
    });
    showStudents();
}

// DELETE
function deleteStudent(i){
    if(confirm("Delete student?")){
        students.splice(i,1);
        showStudents();
    }
}

// EDIT MARKS
function loadSelect(){
    let select=document.getElementById("studentSelect");
    select.innerHTML="";
    students.forEach((s,i)=>{
        let opt=document.createElement("option");
        opt.value=i;
        opt.text=s.name;
        select.appendChild(opt);
    });
}

function loadMarks(){
    let i=document.getElementById("studentSelect").value;
    let s=students[i];
    let html="";
    for(let sub in s.marks){
        html+=`<label>${sub}</label>
        <input type="number" value="${s.marks[sub]}" onchange="students[${i}].marks['${sub}']=parseInt(this.value)">`;
    }
    document.getElementById("marksEditor").innerHTML=html;
}

// DOWNLOAD JSON
function downloadJSON(){
    let dataStr="data:text/json;charset=utf-8,"+encodeURIComponent(JSON.stringify(students,null,2));
    let a=document.createElement("a");
    a.href=dataStr;
    a.download="students.json";
    a.click();
}