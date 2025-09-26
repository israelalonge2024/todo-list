const add = document.getElementById("add");
const input = document.getElementById("input");
const ul = document.getElementById("ul");
const toogle = document.getElementById("toogle");

toogle.addEventListener("click", function () {
  document.body.classList.toggle("darkMode");
});

add.addEventListener("click", function () {
  let task = input.value;
  input.value = "";
  if (!task) {
    alert("Please input a task");
    return;
  }
  const deleBtn = document.createElement("button");
  deleBtn.textContent = "delete";
  deleBtn.style.float = "right";
  deleBtn.style.padding = "3px";
  deleBtn.style.borderRadius = "7px";
  deleBtn.style.border = "none";
  deleBtn.style.background = "black";
  deleBtn.style.fontWeight = "600";
  deleBtn.style.cursor = "pointer";
  deleBtn.style.color = "gray";
  deleBtn.addEventListener("click", function () {
    li.remove();
  });
  const completed = document.createElement("button");
  completed.textContent = "Completed";
  completed.style.float = "right";
  completed.style.marginRight = "10px";
  completed.style.backgroundColor = "green";
  completed.style.border = "none";
  completed.style.color = "#0cf546ff";
  completed.style.padding = "4px";
  completed.style.cursor = "pointer";
  completed.style.borderRadius = "9px";
  completed.addEventListener("click", function () {
    li.style.textDecoration = "line-through green";
  });
  const li = document.createElement("li");
  li.textContent = task;
  li.style.textAlign = "left";
  li.style.padding = "8px";

  function saveTask() {
    document.querySelectorAll("li");
  }
  ul.appendChild(li);
  li.appendChild(deleBtn);
  li.appendChild(completed);
});
