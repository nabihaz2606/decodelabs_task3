const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
const addBtn = document.getElementById("addBtn");
const emptyState = document.getElementById("emptyState");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let currentFilter = "all";

addBtn.addEventListener("click", addTask);

document
.getElementById("search")
.addEventListener("input", renderTasks);

function addTask(){

    const text = taskInput.value.trim();

    if(text === ""){
        alert("Please enter a task");
        return;
    }

    tasks.push({
        text:text,
        completed:false
    });

    taskInput.value="";

    saveTasks();
    renderTasks();
}

function renderTasks(){

    taskList.innerHTML="";

    const search =
    document.getElementById("search")
    .value.toLowerCase();

    const filtered = tasks.filter(task=>{

        const match =
        task.text.toLowerCase().includes(search);

        if(currentFilter==="completed")
            return task.completed && match;

        if(currentFilter==="pending")
            return !task.completed && match;

        return match;
    });

    if(filtered.length===0){
        emptyState.style.display="block";
    }
    else{
        emptyState.style.display="none";
    }

    filtered.forEach(task=>{

        const index = tasks.indexOf(task);

        const li = document.createElement("li");

        li.innerHTML=`
            <span class="${task.completed ? 'completed' : ''}">
                ${task.text}
            </span>

            <div class="actions">
                <button onclick="toggleTask(${index})">✅</button>
                <button onclick="deleteTask(${index})">❌</button>
            </div>
        `;

        taskList.appendChild(li);
    });

    updateDashboard();
}

function toggleTask(index){

    tasks[index].completed =
    !tasks[index].completed;

    saveTasks();
    renderTasks();
}

function deleteTask(index){

    tasks.splice(index,1);

    saveTasks();
    renderTasks();
}

function clearAll(){

    if(confirm("Delete all tasks?")){

        tasks=[];

        saveTasks();
        renderTasks();
    }
}

function filterTasks(type){

    currentFilter = type;

    renderTasks();
}

function updateDashboard(){

    const total = tasks.length;

    const completed =
    tasks.filter(task=>task.completed).length;

    const pending = total - completed;

    document.getElementById("total").textContent = total;
    document.getElementById("completed").textContent = completed;
    document.getElementById("pending").textContent = pending;
}

function toggleDarkMode(){

    document.body.classList.toggle("dark-mode");
}

function saveTasks(){

    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );
}

renderTasks();
taskInput.addEventListener("keypress", function(e){
    if(e.key === "Enter"){
        addTask();
    }
});
taskInput.addEventListener("keypress", function(e){
    if(e.key === "Enter"){
        addTask();
    }
});