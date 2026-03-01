let students = [];
let choice;

while (choice !== "0") {
  choice = prompt(`
===== STUDENT MANAGEMENT =====
1. Create Student
2. Show All Students
3. Filter Scholarship (GPA > 8)
4. Update Student
5. Delete Student
6. Compliance Check
7. Average GPA
8. Normalize Name (UPPERCASE)
0. Exit
Choose:
  `);

  switch (choice) {
    case "1":
      let id = prompt("Enter ID:");
      let name = prompt("Enter Name:");
      let age = Number(prompt("Enter Age:"));
      let gpa = Number(prompt("Enter GPA:"));
      let status = prompt("Enter Status (active/inactive):");
      let student = { id, name, age, gpa, status };
      students.push(student);
      alert("Student added!");
      break;

    case "2":
      if (students.length === 0) {
        alert("No students found!");
      } else {
        let output = "ID | Name | Age | GPA | Status\n";
        output += "-----------------------------\n";
        for (let s of students) {
          output += `${s.id} | ${s.name} | ${s.age} | ${s.gpa} | ${s.status}\n`;
        }
        console.log(output);
        alert("Check console!");
      }
      break;

    case "3":
      let scholarship = students.filter(s => s.gpa > 8);
      console.log("Scholarship Students:", scholarship);
      alert("Check console!");
      break;

    case "4":
      let updateId = prompt("Enter ID to update:");
      let found = students.find(s => s.id === updateId);
      if (found) {
        found.name = prompt("Enter new name:");
        found.gpa = Number(prompt("Enter new GPA:"));
        alert("Updated!");
      } else {
        alert("Student not found!");
      }
      break;

    case "5":
      let deleteId = prompt("Enter ID to delete:");
      let index = students.findIndex(s => s.id === deleteId);
      if (index !== -1) {
        students.splice(index, 1);
        alert("Deleted!");
      } else {
        alert("Not found!");
      }
      break;

    case "6":
      let under18 = students.some(s => s.age < 18);
      let allActive = students.every(s => s.status === "active");
      alert("Has student under 18: " + under18);
      alert("All students active: " + allActive);
      break;

    case "7":
      if (students.length === 0) {
        alert("No data!");
      } else {
        let total = students.reduce((sum, s) => sum + s.gpa, 0);
        let avg = total / students.length;
        alert("Average GPA = " + avg.toFixed(2));
      }
      break;

    case "8":
      let normalized = students.map(s => {
        return { ...s, name: s.name.toUpperCase() };
      });
      console.log("Normalized List:", normalized);
      alert("Check console!");
      break;

    case "0":
      alert("Goodbye!");
      break;

    default:
      alert("Invalid choice!");
  }
}