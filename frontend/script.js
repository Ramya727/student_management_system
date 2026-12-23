
let students = [];
let editIndex = -1;

const form = document.getElementById("studentForm");
const table = document.getElementById("studentTable");
const submitBtn = document.getElementById("submitBtn");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    const id = document.getElementById("studentId").value.trim();
    const name = document.getElementById("studentName").value.trim();
    const department = document.getElementById("department").value.trim();

    if (!id || !name || !department) {
        alert("Please fill all details!");
        return;
    }

    const duplicate = students.some((student, index) =>
        student.id === id && index !== editIndex
    );

    if (duplicate) {
        alert("Student ID already exists!");
        return;
    }

    const student = {
        id: id,
        name: name,
        department: department
    };

    if (editIndex === -1) {
        students.push(student);
        alert("Student Added Successfully!");
    } else {
        students[editIndex] = student;
        editIndex = -1;
        submitBtn.textContent = "Add Student";
        alert("Student Updated Successfully!");
    }

    form.reset();
    displayStudents();
});

function displayStudents() {

    table.innerHTML = "";

    students.forEach(function(student, index) {

        const row = document.createElement("tr");

        const idCell = document.createElement("td");
        idCell.textContent = student.id;

        const nameCell = document.createElement("td");
        nameCell.textContent = student.name;

        const deptCell = document.createElement("td");
        deptCell.textContent = student.department;

        const actionCell = document.createElement("td");

        const editButton = document.createElement("button");
        editButton.textContent = "Edit";
        editButton.className = "edit-btn";
        editButton.onclick = function() {
            editStudent(index);
        };

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";
        deleteButton.onclick = function() {
            deleteStudent(index);
        };

        actionCell.appendChild(editButton);
        actionCell.appendChild(deleteButton);

        row.appendChild(idCell);
        row.appendChild(nameCell);
        row.appendChild(deptCell);
        row.appendChild(actionCell);

        table.appendChild(row);
    });
}

function editStudent(index) {

    const student = students[index];

    document.getElementById("studentId").value = student.id;
    document.getElementById("studentName").value = student.name;
    document.getElementById("department").value = student.department;

    editIndex = index;
    submitBtn.textContent = "Update Student";
}

function deleteStudent(index) {

    if (confirm("Are you sure you want to delete?")) {

        students.splice(index, 1);

        displayStudents();

        alert("Student Deleted Successfully!");
    }
}
