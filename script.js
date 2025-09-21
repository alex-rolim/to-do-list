// Obtenemos los elementos de la página por su ID

const taskInput = document.getElementById('taskInput');
const addTaskButton = document.getElementById('addTaskButton');
const taskList = document.getElementById('taskList');

// Escuchamos el clic en el botón de "Añadir"

addTaskButton.addEventListener('click', function() {
	
    // Obtenemos el texto del input
	
    const taskText = taskInput.value.trim();

    // Verificamos que el texto no esté vacío
	
    if (taskText !== '') {
		
        // Creamos un nuevo elemento de lista (<li>)
		
        const listItem = document.createElement('li');
        listItem.textContent = taskText;

        // Añadimos el nuevo elemento a la lista (<ul>)
		
        taskList.appendChild(listItem);

        // Limpiamos el input
		
        taskInput.value = '';
    }
});