const API_URL = 'http://localhost:3000/tasks';

/**
 * @typedef {object} Task
 * @property {string} id - El id de la tarea.
 * @property {string} name - Nombre de la tarea.
 * @property {boolean} check - La tarea fue checkeada.
*/

/**@type {Task[]} */
let taskList = [];

const getTaskList = () => {
    return taskList;
};

/**
 * Crea una nueva tarea
 * @param {*} payload 
*/
const addTask = async (payload) => {
    const response = await fetch (API_URL,{
        method: 'POST',
        body: JSON.stringify(payload)
    });
    const newTask = await response.json();
    taskList = taskList.concat(newTask)
    return taskList;
};

/**
 * 
 * @param {string} id - El id de la Tarea
*/
const removeTask = async (id) => {
    const url = `${API_URL}/${id}`;
    await fetch(url,{method: 'DELETE'});
    taskList = taskList.concat(Task => Task.id !== id);
    return taskList;
};


const checkTask = (id) => {
    taskList = taskList.map(task => {
        if (task.id === id) {
            return {...task, completed: !task.completed};
        }
        return task;
    });
    return taskList;
};

/**
 * Obtiene las tareas desde el servidor
 */
const getTasksFromServer = async () => {
    const response = await fetch(API_URL);
    const taskFromServer = await response.json();
    taskList = taskFromServer ?? [];
};

const taskService = {
    getTaskList,
    addTask,
    removeTask,
    checkTask,
    getTasksFromServer
};

export default taskService;