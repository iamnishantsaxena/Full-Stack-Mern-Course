// import chalk from "chalk";

// console.log(chalk.green("Server is now ready"));
// console.log(chalk.red("Oops, Something broke!"))

import { greet } from "./greet.js";

const res = await fetch("https://jsonplaceholder.typicode.com/users/1");
const user = await res.json();

console.log(greet("Priya"));
console.log(new Date().toDateString());
console.log(user.address.city);