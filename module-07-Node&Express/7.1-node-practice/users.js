const res = await fetch("https://jsonplaceholder.typicode.com/users/1");
const user = await res.json();

console.log(user.name);
console.log(user.email);