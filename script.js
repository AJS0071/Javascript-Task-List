let tasks = [];
let emptyTasks = "No tasks"


function displayTasks() {
    const tasklist = document.getElementById('taskList');
    tasklist.innerHTML = '';
    tasks.forEach((task, index) => {
        const li = document.createElement('li');
        li.textContent = task;
        const removeButton = document.createElement('button');
        removeButton.textContent = 'Remove';
        removeButton.onclick = () => removeTask(index);
        li.appendChild(removeButton);
        tasklist.appendChild(li);
        
    });
}

function addTask() {
    const taskInput = document.getElementById('taskInput').value;
    if (taskInput) {
        tasks.push(taskInput);
        document.getElementById('taskInput').value = '';
        displayTasks();
    } else {
        alert('Please add a task.');

    }

}

function removeTask(index) {
    tasks.splice(index, 1);
    displayTasks();
    
}