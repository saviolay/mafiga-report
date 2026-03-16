function loginStudent() {
    const code = document.getElementById("studentCode").value;
    const pass = document.getElementById("studentPass").value;

    fetch("data/students.json")
    .then(res => res.json())
    .then(data => {
        const student = data.find(s => s.code === code && s.password === pass);
        if(student){
            // Hifadhi studentCode kwenye sessionStorage
            sessionStorage.setItem("studentCode", student.code);
            window.location.href = "dashboard/student.html";
        } else {
            alert("Code au password si sahihi");
        }
    })
    .catch(err => console.error("Error fetching students.json:", err));
}