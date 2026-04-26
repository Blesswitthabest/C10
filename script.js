// This connects my buttons to JavaScript
const loadTodosButton = document.getElementById("loadTodos");
const loadPostsButton = document.getElementById("loadPosts");
const clearButton = document.getElementById("clearData");
const dataContainer = document.getElementById("dataContainer");

// This function loads todo data from JSONPlaceholder
function loadTodos() {
  dataContainer.innerHTML = "<p>Loading todos...</p>";

  fetch("https://jsonplaceholder.typicode.com/todos")
    .then(function(response) {
      return response.json();
    })
    .then(function(todos) {
      dataContainer.innerHTML = "";

      const firstTenTodos = todos.slice(0, 10);

      firstTenTodos.forEach(function(todo) {
        const card = document.createElement("article");
        card.classList.add("card");

        card.innerHTML = `
          <h2>Todo #${todo.id}</h2>
          <p>${todo.title}</p>
          <p>Status: 
            <span class="${todo.completed ? "completed" : "not-completed"}">
              ${todo.completed ? "Completed" : "Not Completed"}
            </span>
          </p>
        `;

        dataContainer.appendChild(card);
      });
    });
}

// This function loads post data from JSONPlaceholder
function loadPosts() {
  dataContainer.innerHTML = "<p>Loading posts...</p>";

  fetch("https://jsonplaceholder.typicode.com/posts")
    .then(function(response) {
      return response.json();
    })
    .then(function(posts) {
      dataContainer.innerHTML = "";

      const firstSixPosts = posts.slice(0, 6);

      firstSixPosts.forEach(function(post) {
        const card = document.createElement("article");
        card.classList.add("card");

        card.innerHTML = `
          <h2>${post.title}</h2>
          <p>${post.body}</p>
          <small>Post ID: ${post.id}</small>
        `;

        dataContainer.appendChild(card);
      });
    });
}

// This clears the page content
function clearData() {
  dataContainer.innerHTML = "<p>Click a button to load data from JSONPlaceholder.</p>";
}

loadTodosButton.addEventListener("click", loadTodos);
loadPostsButton.addEventListener("click", loadPosts);
clearButton.addEventListener("click", clearData);
