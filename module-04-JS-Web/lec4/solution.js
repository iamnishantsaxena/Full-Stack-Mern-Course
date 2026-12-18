let posts = [];

async function loadPosts() {
    statusEl.innerText = "Loading...";
    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/posts?_limit=6");
        if (!response.ok) throw new Error(`Server said ${response.status}`);
        posts = await response.json();
        statusEl.innerText = "";
        render(posts);
    } catch (error) {
        statusEl.innerText = `Could not load posts: ${error.message}`;
    }
}

function render(list) {
  postsEl.innerHTML = "";
  list.forEach(({ title, body }) => {
    const card = document.createElement("div");
    card.classList.add("card");
    const h = document.createElement("h3");
    h.innerText = title;
    const p = document.createElement("p");
    p.innerText = body;
    card.append(h, p);
    postsEl.append(card);
  });
}

searchBox.addEventListener("input", () => {
  const text = searchBox.value.toLowerCase();
  render(posts.filter((post) => post.title.toLowerCase().includes(text)));
});

loadPosts();