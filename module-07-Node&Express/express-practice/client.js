const res = await fetch("http://localhost:3000/api/messages", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ name: "Asha", text: "Hello" }),
});

console.log(res.status, await res.json());