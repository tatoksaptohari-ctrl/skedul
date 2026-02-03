let tasks = JSON.parse(localStorage.getItem('myWorkTasks')) || [];

// Inisialisasi tampilan pertama kali
document.addEventListener('DOMContentLoaded', render);

function addTask() {
    const taskInput = document.getElementById('taskInput');
    const dateInput = document.getElementById('dateInput');

    if (!taskInput.value || !dateInput.value) {
        alert("Mohon isi tugas dan tanggalnya!");
        return;
    }

    const newTask = {
        id: Date.now(),
        text: taskInput.value,
        deadline: dateInput.value,
        status: 'todo'
    };

    tasks.push(newTask);
    saveAndRender();

    // Reset input
    taskInput.value = '';
    dateInput.value = '';
}

function updateStatus(id) {
    const task = tasks.find(t => t.id === id);
    const states = ['todo', 'doing', 'done'];
    let currentIndex = states.indexOf(task.status);
    task.status = states[(currentIndex + 1) % states.length];
    
    saveAndRender();
}

function deleteTask(id) {
    if(confirm('Hapus pekerjaan ini?')) {
        tasks = tasks.filter(t => t.id !== id);
        saveAndRender();
    }
}

function saveAndRender() {
    localStorage.setItem('myWorkTasks', JSON.stringify(tasks));
    render();
}

function render() {
    const list = document.getElementById('taskList');
    list.innerHTML = '';

    const today = new Date().toISOString().split('T')[0];

    tasks.forEach(task => {
        const isOverdue = task.deadline < today && task.status !== 'done';
        
        const li = document.createElement('li');
        li.innerHTML = `
            <div class="task-info">
                <span class="task-name">${task.text}</span>
                <span class="task-date ${isOverdue ? 'overdue' : ''}">
                    📅 ${task.deadline} ${isOverdue ? '- TERLAMBAT!' : ''}
                </span>
            </div>
            <div class="actions">
                <button class="status-btn ${task.status}" onclick="updateStatus(${task.id})">
                    ${task.status}
                </button>
                <button class="delete-btn" onclick="deleteTask(${task.id})">🗑️</button>
            </div>
        `;
        list.appendChild(li);
    });

    updateProgress();
}

function updateProgress() {
    const progressFill = document.getElementById('progressFill');
    const progressPercent = document.getElementById('progressPercent');
    
    if (tasks.length === 0) {
        progressFill.style.width = '0%';
        progressPercent.innerText = '0%';
        return;
    }

    const completed = tasks.filter(t => t.status === 'done').length;
    const percent = Math.round((completed / tasks.length) * 100);
    
    progressFill.style.width = percent + '%';
    progressPercent.innerText = percent + '%';
}