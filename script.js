let students = [];

function addStudent() {

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const course = document.getElementById("course").value;
    const age = document.getElementById("age").value;
    const mobile = document.getElementById("mobile").value;

    if (
        name === "" ||
        email === "" ||
        course === "" ||
        age === "" ||
        mobile === ""
    ) {
        alert("Please fill all fields");
        return;
    }

    const student = {
        name,
        email,
        course,
        age: Number(age),
        mobile
    };

    students.push(student);

    displayStudents();
    updateStatistics();
    clearForm();
}

function displayStudents() {

    const tableBody =
        document.getElementById("studentTableBody");

    tableBody.innerHTML = "";

    students.forEach((student, index) => {

        tableBody.innerHTML += `
        <tr>
            <td>${student.name}</td>
            <td>${student.email}</td>
            <td>${student.course}</td>
            <td>${student.age}</td>
            <td>${student.mobile}</td>
            <td>
                <button class="delete-btn"
                onclick="deleteStudent(${index})">
                X
                </button>
            </td>
        </tr>
        `;
    });
}

function deleteStudent(index) {
    students.splice(index, 1);
    displayStudents();
    updateStatistics();
}

function updateStatistics() {

    document.getElementById("totalStudents").innerText =
        students.length;

    if (students.length === 0) {
        document.getElementById("averageAge").innerText = 0;
        return;
    }

    const totalAge = students.reduce(
        (sum, student) => sum + student.age,
        0
    );

    const averageAge =
        (totalAge / students.length).toFixed(2);

    document.getElementById("averageAge").innerText =
        averageAge;
}

function clearForm() {

    document.getElementById("name").value = "";
    document.getElementById("email").value = "";
    document.getElementById("course").value = "";
    document.getElementById("age").value = "";
    document.getElementById("mobile").value = "";
}