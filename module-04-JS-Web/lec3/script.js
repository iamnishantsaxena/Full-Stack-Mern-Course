// const student = {
//     name: "Priya",
//     age: 21,
//     city: "Pune",
//     skills: ["HTML", "CSS", "JavaScript"]
// };

// const { name, age, city, skills } = student;
// console.log(name,age, city, skills);

// const { name: studentName, age: studentAge} = student;
// console.log(studentName, studentAge);

// const { country = "India" } = student;
// console.log(country);

// const [first, second] = student.skills;
// console.log(first, second);

// const [, , third] = student.skills;
// console.log(third);

// function showStudentInfo({name, city}) {
//     console.log(`${name} lives in ${city}`);
// }

// showStudentInfo(student);

// const frontend = ["HTML", "CSS", "JavaScript"];
// const backend = ["Node.js", "Express", "MongoDB"];

// const fullStack = [...frontend, ...backend];
// console.log(fullStack);

// const withReact = [...frontend, "React"];
// console.log(withReact);
// console.log(frontend);

// const updated = {...student, age: 22, city: "Mumbai"};
// console.log(updated);
// console.log(student);

// const a = [1, 2, 3];
// const b = a;

// b.push(4);
// console.log(a); // [1, 2, 3, 4]

// const c = [...a];
// c.push(5);
// console.log(a);

// function sum(...numbers) {
//     return numbers.reduce((t, n) => t + n, 0);
// }

// console.log(sum(1, 2, 3));
// console.log(sum(10, 20, 30, 40));

// const student1 = { ...student, age: 21, isEnrolled: true };
// console.log(student1);

// const text = JSON.stringify(student1);
// console.log(text);
// console.log(typeof text);

// const back = JSON.parse(text);
// console.log(back);
// console.log(typeof back);


// import greet, { area, PI } from "./math.js";

// console.log(greet("Priya"), area(2), PI);

const person = {first: "Asha", last: "Rao", age: 24};
const {first, last} = person;

const hobbies = ["chess", "music"];
const moreHobbies = [...hobbies, "travel"];

const message = `Name: ${first} ${last}`;
console.log(message);

const addAges = (a, b) => a + b;

const older = {...person, age: 25};
const back = JSON.parse(JSON.stringify(older));
console.log(back.age);