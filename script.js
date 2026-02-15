const taskInput = document.getElementById('taskInput');
const taskList = document.getElementById('taskList');
const addBtn = document.getElementById('addBtn');
const filter = document.getElementById('filter');
const themeBtn = document.getElementById('themeBtn');

document.addEventListener('DOMContentLoaded', loadTasks);
addBtn.addEventListener('click', addTask);
filter.addEventListener('change', applyFilter);
themeBtn.addEventListener('click', toggleTheme);

function addTask() {
  const taskText = taskInput.value.trim();
  if (taskText === '') {
    alert('Please enter a task!');
    return;
  }

  createTaskElement(taskText);
  saveTaskToStorage(taskText);
  taskInput.value = '';
}

function createTaskElement(taskText, completed = false) {
  const li = document.createElement('li');
  li.textContent = taskText;
  if (completed) li.classList.add('completed');

  li.addEventListener('click', () => {
    li.classList.toggle('completed');
    updateStorage();
    applyFilter();
  });

  const delBtn = document.createElement('button');
  delBtn.textContent = 'Delete';
  delBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    li.remove();
    updateStorage();
  });

  li.appendChild(delBtn);
  taskList.appendChild(li);
}

function saveTaskToStorage(taskText) {
  let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
  tasks.push({ text: taskText, completed: false });
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

function loadTasks() {
  const theme = localStorage.getItem('theme');
  if (theme === 'dark') document.body.classList.add('dark');
  themeBtn.textContent = document.body.classList.contains('dark') ? '☀️' : '🌙';

  let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
  tasks.forEach(task => createTaskElement(task.text, task.completed));
}

function updateStorage() {
  const tasks = [];
  document.querySelectorAll('#taskList li').forEach(li => {
    tasks.push({
      text: li.firstChild.textContent,
      completed: li.classList.contains('completed')
    });
  });
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

function applyFilter() {
  const value = filter.value;
  const allTasks = document.querySelectorAll('#taskList li');

  allTasks.forEach(li => {
    switch (value) {
      case 'all':
        li.style.display = 'flex';
        break;
      case 'completed':
        li.style.display = li.classList.contains('completed') ? 'flex' : 'none';
        break;
      case 'pending':
        li.style.display = !li.classList.contains('completed') ? 'flex' : 'none';
        break;
    }
  });
}

function toggleTheme() {
  document.body.classList.toggle('dark');
  localStorage.setItem('theme', document.body.classList.contains('dark') ? 'dark' : 'light');
  themeBtn.textContent = document.body.classList.contains('dark') ? '☀️' : '🌙';
}
