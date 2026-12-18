
const title = document.querySelector("#name");
const role = document.querySelector(".role");
const card = document.querySelector("#card"); 
const skills = document.querySelector("#skills");

title.innerText = "Rahul Verma";
role.innerText = "Learning the MERN Stack";

title.classList.add("highlight");

["Git", "React", "Node.js"].forEach((skill) => {
    const li = document.createElement("li");
    li.innerText = skill;
    li.classList.add("skill");
    skills.append(li);
});

card.classList.add("dark");
console.log(card.classList.contains("dark") ? "Dark mode on" : "Light mode on");

skills.firstElementChild.remove();


// const title = document.getElementById("name");
// console.log(title);

// const role = document.querySelector(".role");  // first matching element
// const card = document.querySelector("#card");  // # means Id, . means class
// const skills = document.querySelectorAll(".skill"); // all matching elements

// console.log(role);
// console.log(skills);
// console.log(skills.length);

// skills.forEach((skill) => {
//     console.log(skill.innerText);
// });

// // title.innerText = "Rahul Verma";
// // role.innerText = "Learning the MERN Stack";

// // title.style.color = "tomato";
// // title.style.fontSize = "48px";
// // card.style.backgroundColor = "lavender";

// card.classList.add("dark");
// card.classList.remove("dark");

// card.classList.toggle("dark"); // if dark is present, remove it, if not present, add it

// console.log(card.classList.contains("dark"));

// if (card.classList.contains("dark")) {
//     console.log("Card is dark");
//     title.innerText = "Dark Mode";
// } else {
//     console.log("Card is light");
//     title.innerText = "Light Mode";
// }

// const list = document.querySelector("#skills");

// const item = document.createElement("li");
// item.innerText = "Javascript";
// item.classList.add("skill");

// list.append(item);

// const moreSkills = ["Git", "React", "Node.js", "MongoDB"];

// moreSkills.forEach((skill) => {
//     const item = document.createElement("li");
//     item.innerText = skill;
//     item.classList.add("skill");

//     list.append(item);
// });

// list.lastElementChild.remove(); // removes the last element from the list

