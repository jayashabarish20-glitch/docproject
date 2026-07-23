async function addStudent() {

    const name = document.getElementById("name").value;
    const department = document.getElementById("department").value;

    if (name === "" || department === "") {
        alert("Please fill all fields");
        return;
    }

    const response = await fetch("http://localhost:5000/students", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            name,
            department
        })
    });

    const result = await response.json();

    alert(result.message);

    document.getElementById("name").value = "";
    document.getElementById("department").value = "";

    loadStudents();
}

async function loadStudents() {

    const response = await fetch("http://localhost:5000/students");

    const students = await response.json();

    const studentList = document.getElementById("studentList");

    studentList.innerHTML = "";

    students.forEach(student => {

        const li = document.createElement("li");

        li.textContent = `${student.name} - ${student.department}`;

        studentList.appendChild(li);

    });

}

loadStudents();