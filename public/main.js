const params = new URLSearchParams(window.location.search);
const id = params.get("id");
const root = document.getElementById("root");

async function renderPost(id) {
  const response = await fetch(`/posts/${id}`);
  const post = await response.json();

  root.innerHTML = `
		<div>
			<a href="/">Powrót do listy</a>
			<h1>${post.title}</h1>
			<p>${post.body}</p>
		</div>
	
	`;
}

async function renderPosts() {
  const response = await fetch(`/posts`);
  const posts = await response.json();

  let list = "";

  for (const post of posts) {
    list += `
			<li>
				<a href="/?id=${post.id}">${post.title}</a>
			</li>
		`;
  }

  root.innerHTML = `<ul>${list}</ul>`;
}

if (id !== null) {
  renderPost(id);
} else {
  renderPosts();
}
