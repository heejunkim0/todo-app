const form = document.getElementById('todo-form');
const input = document.getElementById('todo-input');
const list = document.getElementById('todo-list');
const stats = document.getElementById('todo-stats');
const emptyState = document.getElementById('todo-empty');
const dateEl = document.getElementById('today-date');

let todos = JSON.parse(localStorage.getItem('todos') || '[]');

// 다크모드
const themeToggle = document.getElementById('theme-toggle');
const savedTheme = localStorage.getItem('theme') ||
    (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
document.documentElement.setAttribute('data-theme', savedTheme);

themeToggle.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('theme', next);
});

// 오늘 날짜 표시
const today = new Date();
dateEl.textContent = today.toLocaleDateString('ko-KR', {
    year: 'numeric', month: 'long', day: 'numeric', weekday: 'long'
});

function saveTodos() {
    localStorage.setItem('todos', JSON.stringify(todos));
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

function renderTodos() {
    list.innerHTML = '';

    const total = todos.length;
    const done = todos.filter(t => t.done).length;

    // Empty state
    emptyState.classList.toggle('hidden', total > 0);

    todos.forEach((todo, index) => {
        const li = document.createElement('li');
        li.className = 'todo-item' + (todo.done ? ' done' : '');

        li.innerHTML = `
            <div class="checkbox">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="3"><path d="M20 6L9 17l-5-5"/></svg>
            </div>
            <span>${escapeHtml(todo.text)}</span>
            <button class="delete-btn">&times;</button>
        `;

        li.querySelector('.checkbox').addEventListener('click', () => {
            todos[index].done = !todos[index].done;
            saveTodos();
            renderTodos();
        });

        li.querySelector('.delete-btn').addEventListener('click', () => {
            todos.splice(index, 1);
            saveTodos();
            renderTodos();
        });

        list.appendChild(li);
    });

    // Stats
    if (total > 0) {
        const percent = Math.round((done / total) * 100);
        stats.classList.remove('hidden');
        stats.innerHTML = `
            <div style="width:100%">
                <div style="display:flex;justify-content:space-between;margin-bottom:4px">
                    <span class="stat-item">전체 <strong>${total}</strong></span>
                    <span class="stat-item">완료 <strong>${done}</strong></span>
                    <span class="stat-item">남은 할 일 <strong>${total - done}</strong></span>
                </div>
                <div class="progress-bar">
                    <div class="progress-fill" style="width:${percent}%"></div>
                </div>
            </div>
        `;
    } else {
        stats.classList.add('hidden');
    }
}

form.addEventListener('submit', (e) => {
    e.preventDefault();
    const text = input.value.trim();
    if (!text) return;

    todos.push({ text, done: false });
    saveTodos();
    renderTodos();
    input.value = '';
    input.focus();
});

renderTodos();
