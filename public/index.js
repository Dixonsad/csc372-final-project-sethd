const authControls = document.getElementById('auth-controls');
const loginPrompt = document.getElementById('login-prompt');
const tasksSection = document.getElementById('tasks-section');
const taskForm = document.getElementById('task-form');
const taskInput = document.getElementById('task-input');
const taskList = document.getElementById('task-list');
const errorMessage = document.getElementById('error-message');
const adviceText = document.getElementById('advice-text');
const newAdviceBtn = document.getElementById('new-advice-btn');

// 1. Load random advice
async function loadAdvice() {
  try {
    const res = await fetch('https://api.adviceslip.com/advice', { cache: 'no-store' });
    const data = await res.json();
    adviceText.textContent = '"' + data.slip.advice + '"';
  } catch (err) {
    adviceText.textContent = 'Could not load advice right now.';
  }
}

// 2. Check if user is logged in
async function checkAuth() {
  try {
    const res = await fetch('/auth/user');
    const data = await res.json();

    if (data.user) {
      authControls.innerHTML = `
        <div class="user-info">
          <span>Hi, <strong>${data.user.username}</strong></span>
          <a href="/auth/logout" class="btn-secondary btn-small">Log out</a>
        </div>
      `;
      loginPrompt.classList.add('hidden');
      tasksSection.classList.remove('hidden');
      loadTasks();
    } else {
      authControls.innerHTML = `<a href="/auth/github" class="btn-primary btn-small">Log in with GitHub</a>`;
      loginPrompt.classList.remove('hidden');
      tasksSection.classList.add('hidden');
    }
  } catch (err) {
    showError('Failed to check login status.');
  }
}

// 3. GET /api/tasks
async function loadTasks() {
  try {
    const res = await fetch('/api/tasks');
    if (!res.ok) throw new Error('Failed to load tasks');
    const tasks = await res.json();
    renderTasks(tasks);
  } catch (err) {
    showError(err.message);
  }
}

function renderTasks(tasks) {
  taskList.innerHTML = '';

  if (tasks.length === 0) {
    taskList.innerHTML = '<li>No tasks yet. Add one above!</li>';
    return;
  }

  tasks.forEach((task) => {
    const li = document.createElement('li');
    li.className = 'task-item';

    const leftDiv = document.createElement('div');
    leftDiv.className = 'task-left';

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = task.completed;
    checkbox.setAttribute('aria-label', 'Mark "' + task.title + '" as completed');
    checkbox.addEventListener('change', () => {
      updateTask(task.id, task.title, checkbox.checked);
    });

    const span = document.createElement('span');
    span.className = 'task-title' + (task.completed ? ' completed' : '');
    span.textContent = task.title;

    leftDiv.appendChild(checkbox);
    leftDiv.appendChild(span);

    const actionsDiv = document.createElement('div');
    actionsDiv.className = 'task-actions';

    const editBtn = document.createElement('button');
    editBtn.type = 'button';
    editBtn.className = 'btn-secondary btn-small';
    editBtn.textContent = 'Edit';
    editBtn.addEventListener('click', () => {
      const newTitle = prompt('Edit task:', task.title);
      if (newTitle && newTitle.trim()) {
        updateTask(task.id, newTitle.trim(), task.completed);
      }
    });

    const deleteBtn = document.createElement('button');
    deleteBtn.type = 'button';
    deleteBtn.className = 'btn-danger';
    deleteBtn.textContent = 'Delete';
    deleteBtn.addEventListener('click', () => deleteTask(task.id));

    actionsDiv.appendChild(editBtn);
    actionsDiv.appendChild(deleteBtn);

    li.appendChild(leftDiv);
    li.appendChild(actionsDiv);
    taskList.appendChild(li);
  });
}

// 4. POST /api/tasks
taskForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const title = taskInput.value.trim();
  if (!title) return;

  try {
    clearError();
    const res = await fetch('/api/tasks', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title }),
    });
    if (!res.ok) throw new Error('Could not add task');
    taskInput.value = '';
    loadTasks();
  } catch (err) {
    showError(err.message);
  }
});

// 5. PUT /api/tasks/:id
async function updateTask(id, title, completed) {
  try {
    clearError();
    const res = await fetch('/api/tasks/' + id, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, completed }),
    });
    if (!res.ok) throw new Error('Could not update task');
    loadTasks();
  } catch (err) {
    showError(err.message);
  }
}

// 6. DELETE /api/tasks/:id
async function deleteTask(id) {
  try {
    clearError();
    const res = await fetch('/api/tasks/' + id, {
      method: 'DELETE',
    });
    if (!res.ok) throw new Error('Could not delete task');
    loadTasks();
  } catch (err) {
    showError(err.message);
  }
}

function showError(msg) {
  errorMessage.textContent = msg;
  errorMessage.classList.remove('hidden');
}

function clearError() {
  errorMessage.textContent = '';
  errorMessage.classList.add('hidden');
}

newAdviceBtn.addEventListener('click', loadAdvice);

loadAdvice();
checkAuth();