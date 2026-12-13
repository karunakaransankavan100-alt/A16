const API_URL = "http://localhost:5000/api/students";

const studentForm = document.getElementById("studentForm");
const studentList = document.getElementById("studentList");

// Load students
async function loadStudents() {
  try {
    const response = await fetch(API_URL);
    const students = await response.json();

    studentList.replaceChildren();

    students.forEach((student) => {
      const card = document.createElement("div");
      card.className = "student";

      const name = document.createElement("p");
      name.textContent = "Name: " + student.name;

      const email = document.createElement("p");
      email.textContent = "Email: " + student.email;

      const course = document.createElement("p");
      course.textContent = "Course: " + student.course;

      card.append(name, email, course);
      studentList.appendChild(card);
    });
  } catch (error) {
    studentList.textContent = "Unable to load students.";
    console.error(error);
  }
}

// Save student
studentForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const student = {
    name: document.getElementById("name").value,
    email: document.getElementById("email").value,
    course: document.getElementById("course").value
  };

  try {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(student)
    });

    if (!response.ok) {
      throw new Error("Could not save student");
    }

    studentForm.reset();
    await loadStudents();

    alert("Student saved successfully!");
  } catch (error) {
    alert("Error saving student. Check the server.");
    console.error(error);
  }
});

loadStudents();