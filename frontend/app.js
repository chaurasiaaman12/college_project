const API = "http://localhost:5000";

function login() {
  fetch(API + "/api/auth/login", {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({
      username: document.getElementById("username").value,
      password: document.getElementById("password").value
    })
  })
  .then(res => res.json())
  .then(data => {
    localStorage.setItem("token", data.token);
    alert("Logged in");
    getTasks();
  });
}

function getTasks() {
  fetch(API + "/api/tasks", {
    headers: {
      "Authorization": localStorage.getItem("token")
    }
  })
  .then(res => res.json())
  .then(data => {
    const list = document.getElementById("list");
    list.innerHTML = "";

    data.forEach(t => {
      const li = document.createElement("li");
      li.innerText = t.text;

      const btn = document.createElement("button");
      btn.innerText = "Delete";
      btn.onclick = () => deleteTask(t._id);

      li.appendChild(btn);
      list.appendChild(li);
    });
  });
}

function addTask() {
  fetch(API + "/api/tasks", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": localStorage.getItem("token")
    },
    body: JSON.stringify({
      text: document.getElementById("task").value
    })
  }).then(() => getTasks());
}

function deleteTask(id) {
  fetch(API + "/api/tasks/" + id, {
    method: "DELETE",
    headers: {
      "Authorization": localStorage.getItem("token")
    }
  }).then(() => getTasks());
}