function TaskList() {
  this.tasks = ["task 1", "task 2"];
  this.addTask = (task) => {
    this.tasks.push(task);
  };
}

const taskList = new TaskList();

function createListItem(text) {
  const listItem = document.createElement("li");
  const input = document.createElement("input");
  input.type = "checkbox";
  input.checked = false;
  listItem.appendChild(input);
  listItem.appendChild(document.createTextNode(" " + text));
  return listItem;
}

function displayTodoList() {
  const list = document.querySelector("#tasks");
  list.innerHTML = "";

  for (let i = 0; i < taskList.tasks.length; i++) {
    const task = taskList.tasks[i];
    const li = createListItem(task);
    list.appendChild(li);
  }
}

function handleEnterTask() {
  const input = document.getElementById("task-input");
  input.onkeydown = function (event) {
    if (event.key == "Enter") {
      const task = event.target.value;
      if (task.length < 1) {
        return;
      }
      taskList.addTask(task);
      displayTodLit();
      event.target.value = "";
    }
  };
}

function start() {
  displayTodoList();
  handleEnterTask();
}
