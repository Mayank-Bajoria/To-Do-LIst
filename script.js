const input = document.getElementById("taskInput")
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

loadTasks();

addBtn.addEventListener("click", addTask);

function addTask() {
    const taskText = input.value.trim();

    if (taskText == "") {
        alert("Please enter a task")
        return
    }
    createTaskElement(taskText);

    saveTasks();

    input.value = "";
}

function createTaskElement(taskText){

    const li = document.createElement("li");

    const span = document.createElement("span");
    span.innerText = taskText;

    span.addEventListener("click",function(){
        span.classList.toggle("completed");
        saveTasks()
    });

    const deleteBtn = document.createElement("button");
    deleteBtn.innerText = "Delete";
    deleteBtn.classList.add("delete-btn");

    deleteBtn.addEventListener("click",function(){
        li.remove();
        saveTasks()
    });

    li.appendChild(span);
    li.appendChild(deleteBtn);

    taskList.appendChild(li);

}

function saveTasks(){
    localStorage.setItem("tasks", taskList.innerHTML);
}

function loadTasks(){

const savedTasks = localStorage.getItem("tasks");

if(savedTasks){
taskList.innerHTML = savedTasks;
}

}

const darkModeBtn = document.getElementById("darkModeToggle");


if(localStorage.getItem("theme") === "dark"){
    document.body.classList.add("dark-mode");
}


darkModeBtn.addEventListener("click", function(){

    document.body.classList.toggle("dark-mode");

    if(document.body.classList.contains("dark-mode")){
        localStorage.setItem("theme","dark");
    }else{
        localStorage.setItem("theme","light");
    }

});