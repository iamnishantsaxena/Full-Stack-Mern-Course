const students = [
  { name: "Asha", marks: 78 },
  { name: "Rahul", marks: 35 },
  { name: "Meera", marks: 91 },
  { name: "Karan", marks: 52 },
  { name: "Sana", marks: 66 }
];

const passedNames = students
  .filter((s) => s.marks >= 40)
  .map((s) => s.name);
console.log("Passed:", passedNames);

const totalMarks = students.reduce((sum, s) => sum + s.marks, 0);
console.log(`Average: ${totalMarks / students.length}`);

let topper = students[0];
for (const s of students) {
  if (s.marks > topper.marks) {
    topper = s;
  }
}
console.log(`Topper: ${topper.name}`);

students.push({ name: "Vikram", marks: 83 });
console.log(`Students now: ${students.length}`);