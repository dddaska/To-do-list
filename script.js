document.addEventListener('DOMContentLoaded', function() {
  const tasksList = document.getElementById('tasks-list');
  for (let i = 0; i < 12; i++) {
    const item = createTodoItem();
    tasksList.appendChild(item);
  }

  const prioritiesList = document.getElementById('priorities-list');
  for (let i = 1; i <= 5; i++) {
    const item = createPriorityItem(i);
    prioritiesList.appendChild(item);
  }

  const notesList = document.getElementById('notes-list');
  for (let i = 0; i < 5; i++) {
    const line = document.createElement('div');
    line.className = 'line';
    const input = document.createElement('input');
    input.type = 'text';
    input.placeholder = '';
    line.appendChild(input);
    notesList.appendChild(line);
  }

  const remindersList = document.getElementById('reminders-list');
  for (let i = 0; i < 4; i++) {
    const item = createTodoItem();
    remindersList.appendChild(item);
  }

  loadData();

  document.querySelectorAll('input').forEach(input => {
    input.addEventListener('input', saveData);
  });
});

function createTodoItem() {
  const item = document.createElement('div');
  item.className = 'item';

  const checkbox = document.createElement('div');
  checkbox.className = 'checkbox';
  checkbox.addEventListener('click', function() {
    this.classList.toggle('checked');
    item.classList.toggle('done');
    saveData();
  });

  const input = document.createElement('input');
  input.type = 'text';
  input.placeholder = '';

  item.appendChild(checkbox);
  item.appendChild(input);

  return item;
}

function createPriorityItem(num) {
  const item = document.createElement('div');
  item.className = 'item';

  const number = document.createElement('div');
  number.className = 'number';
  number.textContent = num;

  const input = document.createElement('input');
  input.type = 'text';
  input.placeholder = '';

  item.appendChild(number);
  item.appendChild(input);

  return item;
}

function saveData() {
  const data = {
    tasks: [],
    priorities: [],
    notes: [],
    reminders: []
  };

  document.querySelectorAll('#tasks-list .item').forEach(item => {
    data.tasks.push({
      text: item.querySelector('input').value,
      done: item.classList.contains('done')
    });
  });

  document.querySelectorAll('#priorities-list .item input').forEach(input => {
    data.priorities.push(input.value);
  });

  document.querySelectorAll('#notes-list input').forEach(input => {
    data.notes.push(input.value);
  });

  document.querySelectorAll('#reminders-list .item').forEach(item => {
    data.reminders.push({
      text: item.querySelector('input').value,
      done: item.classList.contains('done')
    });
  });

  localStorage.setItem('todoListData', JSON.stringify(data));
}

function loadData() {
  const saved = localStorage.getItem('todoListData');
  if (!saved) return;

  try {
    const data = JSON.parse(saved);

    if (data.tasks) {
      const items = document.querySelectorAll('#tasks-list .item');
      data.tasks.forEach((task, i) => {
        if (items[i]) {
          items[i].querySelector('input').value = task.text || '';
          if (task.done) {
            items[i].classList.add('done');
            items[i].querySelector('.checkbox').classList.add('checked');
          }
        }
      });
    }

    if (data.priorities) {
      const inputs = document.querySelectorAll('#priorities-list .item input');
      data.priorities.forEach((text, i) => {
        if (inputs[i]) inputs[i].value = text || '';
      });
    }

    if (data.notes) {
      const inputs = document.querySelectorAll('#notes-list input');
      data.notes.forEach((text, i) => {
        if (inputs[i]) inputs[i].value = text || '';
      });
    }

    if (data.reminders) {
      const items = document.querySelectorAll('#reminders-list .item');
      data.reminders.forEach((rem, i) => {
        if (items[i]) {
          items[i].querySelector('input').value = rem.text || '';
          if (rem.done) {
            items[i].classList.add('done');
            items[i].querySelector('.checkbox').classList.add('checked');
          }
        }
      });
    }
  } catch (e) {
    console.log('No saved data');
  }
}
