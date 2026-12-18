// console.log("1. Start");

// setTimeout(() => {
//     console.log("2. This comes after 2 seconds");
// }, 2000);

// console.log("3. End");

// const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// wait(1500).then(() => {
//     console.log("Done waiting");
// });

// fetch("https://jsonplaceholder.typicode.com/users/1")
//     .then((response) => response.json())
//     .then((user) => console.log(user.name))
//     .catch((error) => console.log("Something went wrong", error));

// async function getUser(id) {
//    try {
//         const response = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`);
        
//         if (!response.ok) {
//             throw new Error(`HTTP error! status: ${response.status}`);
//         }
//         const user = await response.json();
//         console.log(user.name);
//     } catch (error) {
//         console.log("Something went wrong", error.message);
//     }
// }

// getUser(1);
// getUser(9999);


const usersEl = document.querySelector("#users");
const statusEl = document.querySelector("#status");

async function loadUsers() {
    statusEl.textContent = "Loading users...";
    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/users");
        if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
        const users = await response.json();

        statusEl.textContent = `Loaded ${users.length} users`;
        showUsers(users);
    } catch (error) {
        statusEl.textContent = `Could not load users: ${error.message}`;
    }
}

function showUsers(users) {
    users.forEach(({name, email, address}) => {
        const card = document.createElement("div");
        card.classList.add("card");
        card.innerHTML = "";

        const title = document.createElement("h3");
        title.innerText = name;

        const line = document.createElement("p");
        line.innerText = `${email} . ${address.city}`;

        card.append(title, line);
        usersEl.append(card);
    });
}

loadUsers();