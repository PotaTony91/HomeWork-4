const input = document.getElementById('textInput');
const button = document.getElementById('addButton');
const container = document.getElementById('newParagraphs');
const counterInfo = document.getElementById('counterInfo');

function updateCounter() {
    const count = container.children.length;
    counterInfo.textContent = `Параграфов: ${count}`;
}

function updateButtonVisibility() {
    if (input.value.trim() !== '') {
        button.classList.remove('hidden');  // показываем кнопку
    } else {
        button.classList.add('hidden');     // скрываем кнопку
    }
}

input.addEventListener('input', updateButtonVisibility);

button.addEventListener('click', function() {
    const text = input.value.trim();
    
    if (text === '') {
        return;
    }

    const newParagraph = document.createElement('p');
    newParagraph.textContent = text;
    
    container.appendChild(newParagraph);

    if (container.children.length > 5) {
        container.removeChild(container.firstElementChild);
    }

    input.value = '';
    

    button.classList.add('hidden');


    updateCounter();
});

updateCounter();

updateButtonVisibility();