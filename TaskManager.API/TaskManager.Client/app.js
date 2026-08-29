const API_URL = "http://localhost:5262/api/tasks"; 

document.addEventListener("DOMContentLoaded", getTasks);
document.getElementById("taskForm").addEventListener("submit", addTask);

async function getTasks() {
    try {
        const response = await fetch(API_URL);
        const tasks = await response.json();
        displayTasks(tasks);
    } catch (error) {
        console.error("خطأ في جلب البيانات:", error); 
    } 
} 

function displayTasks(tasks) {
    const list = document.getElementById("taskList");
    list.innerHTML = "";

    // Update task counts
    const totalCount = tasks.length;
    const completedCount = tasks.filter(t => t.isDone).length;
    
    if(document.getElementById("totalTasksCount"))
        document.getElementById("totalTasksCount").textContent = totalCount;
    if(document.getElementById("completedTasksCount"))
        document.getElementById("completedTasksCount").textContent = completedCount;

    if (tasks.length === 0) {
        list.innerHTML = `<li class="text-center py-6 text-slate-500 font-medium">لا يوجد مهام حالياً. أضف مهمة جديدة للبدء!</li>`;
        return;
    }

    tasks.forEach(task => {
        const li = document.createElement("li");
        li.className = "flex items-center justify-between p-4 bg-slate-800/80 border border-slate-700/60 rounded-xl shadow-sm";
        if (task.isDone) li.classList.add("done");

        li.innerHTML = `
            <div class="task-info flex items-center gap-3">
                <input type="checkbox" ${task.isDone ? "checked" : ""} 
                       onchange="toggleTaskDone(${task.id}, '${task.title}', '${task.priority}', this.checked)">
                <span class="task-title text-slate-200 font-medium">${task.title}</span>
                <span class="priority-badge ${task.priority}">${task.priority}</span>
            </div>
            <button class="btn-delete text-slate-400 hover:text-red-400 hover:bg-red-500/10 p-2 rounded-lg transition" 
                    onclick="deleteTask(${task.id})" title="حذف المهمة">
                <i class="fa-regular fa-trash-can text-lg"></i>
            </button> 
        `;
        list.appendChild(li);
    });
}

async function addTask(e) {
    e.preventDefault();
    const title = document.getElementById("titleInput").value;
    const priority = document.getElementById("priorityInput").value;

    const newTask = {
        title: title,
        priority: priority,
        isDone: false 
    };

    try {
        await fetch(API_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(newTask)
        });

        document.getElementById("titleInput").value = "";
        getTasks(); 
    } catch (error) {
        console.error("خطأ في الإضافة:", error);
    }
}

async function toggleTaskDone(id, title, priority, isDone) {
    const updatedTask = { id, title, priority, isDone };

    try {
        await fetch(`${API_URL}/${id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(updatedTask)
        });
        getTasks(); 
    } catch (error) {
        console.error("خطأ في التحديث:", error);
    }
}

async function deleteTask(id) {
    try {
        await fetch(`${API_URL}/${id}`, {
            method: "DELETE"
        });
        getTasks(); 
    } catch (error) {
        console.error("خطأ في الحذف:", error);
    }
}