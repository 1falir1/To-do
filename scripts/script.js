const clone = document.querySelector('#to-do__item-template');
let items;
const listElement = document.querySelector('.items-container');
const formElement = document.querySelector('.form-input');
const inputElement = document.querySelector('.input__text');



formElement.addEventListener('submit', (event) => {
    event.preventDefault();
    listElement.prepend(createItem(inputElement.value));
    items = getTasksFromDOM();
    saveTasks(items);
    formElement.reset();
});

function createItem(value) {
    const newItem = clone.content.cloneNode(true);
    const textElement = newItem.querySelector('.to-do__item-text');
    const deleteButton = newItem.querySelector('.to-do__item-button_type_delete');
    deleteButton.addEventListener('click', () => {
        deleteButton.closest('.to-do__item').remove();
        items = getTasksFromDOM();
        saveTasks(items);
    });
    const duplicateButton = newItem.querySelector('.to-do__item-button_type_duplicate');
    duplicateButton.addEventListener('click', () => {
        const itemName = textElement.textContent;
        const newItem = createItem(itemName);
        listElement.prepend(newItem);
        items = getTasksFromDOM();
        saveTasks(items);
    });
    const editButton = newItem.querySelector('.to-do__item-button_type_edit');
    editButton.addEventListener('click', () => {
        textElement.setAttribute('contenteditable', 'true');
        textElement.focus();
    });
    textElement.addEventListener('blur', () => {
        textElement.setAttribute('contenteditable', 'false');
        items = getTasksFromDOM();
        saveTasks(items);
    });
    textElement.textContent = value;
    return newItem;
}

function getTasksFromDOM() {
    const tasks = [];
    const itemsNamesElements = Array.from(listElement.querySelectorAll('.to-do__item-text'));
    itemsNamesElements.forEach((item) => tasks.push(item.textContent));
    return tasks;
}

function saveTasks(array) {
    localStorage.setItem('tasks', JSON.stringify(array));
}

function loadTasks() {
    if (!localStorage.getItem('tasks')) {
        return ['Сделать проектную работу', 'Полить цветы', 'Пройти туториал по Реакту', 'Сделать фронт для своего проекта', 'Прогуляться по улице в солнечный день', 'Помыть посуду'];;
    }
    else {
        return JSON.parse(localStorage.getItem('tasks'));
    }
}


items = loadTasks();
items.forEach((value) => {listElement.append(createItem(value));});
