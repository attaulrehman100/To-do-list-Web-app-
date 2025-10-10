var tasks = [];

var editIndex = null;

function newTask(){
    var input = document.getElementById('inputTask');
    var text = input.value.trim();
    if(text === ""){
        alert("Write Something to add task");
        return;
    }
    if(editIndex !== null){
        
            tasks[editIndex] = text;
            editIndex = null;
        } else {
        
            tasks.push(text);
        }

        input.value = "";
        showTasks();
        console.log(tasks);
}

function showTasks(){
        var taskList = document.getElementById('task-list');
        taskList.innerHTML = "";
        
        for(var i = 0; i < tasks.length; i++){
            taskList.innerHTML += `
    <div class="task-set">
        <div class="task">
            <li>${tasks[i]}</li>
        </div>
        <div class="icons">
            <button onclick='editTask(${i})'><i  class="fa-regular fa-pen-to-square"></i></button>
            <button onclick="deleteTask(${i})"<i  class="fa-solid fa-trash"></i>
        </div>
    </div>  
            `;
        }
    }

    function editTask(index){

        var update = document.getElementById('inputTask');
        update.value = tasks[index];
        editIndex = index; 

    }
    function deleteTask(index){
    tasks.splice(index, 1);
    showTasks();
}
