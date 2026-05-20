function addTask() {
  let input = document.getElementById("inputTask");
  let task = input.value;
  if (task == "") {
    alert("enter task");
    return;
  }
  let li = document.createElement("li");
  li.onclick = function () {
    li.style.textDecoration = "line-through";
  };
  li.innerText = task;
  let deleteBtn = document.createElement("button");
  deleteBtn.innerText = "Delete";
  deleteBtn.onclick = function () {
    li.remove();
  };
  li.appendChild(deleteBtn);

  document.getElementById("taskList").appendChild(li);
  input.value = "";
}
