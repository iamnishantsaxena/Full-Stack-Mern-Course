const countEl = document.getElementById("count");
const plusBtn = document.getElementById("plus");
const resetBtn = document.getElementById("reset");

let count = 0;

plusBtn.addEventListener("click", () => {
    count++;
    countEl.textContent = count;
});

resetBtn.addEventListener("click", () => {
    count = 0;
    countEl.textContent = count;
});

const nameBox = document.querySelector("#nameBox");
const hello = document.querySelector("#hello");

nameBox.addEventListener("input", () => {
    hello.innerText = `Hello, ${nameBox.value}!`;
});

nameBox.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        console.log("You pressed Enter");
    }
});


plusBtn.addEventListener("click", (event) => {
    console.log(event);
    console.log(event.target);
});

const form = document.querySelector("#signup");

form.addEventListener("submit", (event) => {
    event.preventDefault();
    console.log("Form submitted");
});

const emailInput = document.querySelector("#email");
const passwordInput = document.querySelector("#password");
const message = document.querySelector("#message");

form.addEventListener("submit", (event) => {
    event.preventDefault();

    const email = emailInput.value.trim();
    const password = passwordInput.value;

    if (email === "" || password === "") {
        message.innerText = "Please fill in all fields.";
        message.style.color = "red";
    } else if (!email.includes("@")) {
        message.innerText = "Please enter a valid email address.";
        message.style.color = "red";
    } else if (password.length < 6) {
        message.innerText = "Password must be at least 6 characters long.";
        message.style.color = "red";
    } else {
        message.innerText = `Welcome, ${email}! Your account has been created.`;
        message.style.color = "green";
    }
});



const box = document.querySelector("#box");
const counter = document.querySelector("#counter");
const MAX = 100;

box.addEventListener("input", () => {
    const length = box.value.length;
    counter.innerText = `${length} / ${MAX}`;
    counter.classList.toggle("over", length > MAX);
});