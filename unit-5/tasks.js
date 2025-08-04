class Task {
    // Counter for the 
    static #idCounter = 0; 

    constructor(description, completed = false) {
        this.id = Task.#idCounter
        Task.#idCounter += 1;
        this.description = description
        this.completed = completed
    }
}

class TaskManager {
    taskList = []

    static #generateDisplayString(taskList) {
        return taskList.map(
            (task) => `${task.id} - ${task.completed ? '🟢' : '❌'} ${task.description}`
        ).join('\n')
    }

    addTask(taskDescription) {
        this.taskList.push(new Task(taskDescription))
    }

    listTasks() {
        console.log(TaskManager.#generateDisplayString(this.taskList))
    }

    deleteTask(taskId) {
        // Find task with id
        const taskIndex = this.taskList.findIndex((task) => task.id === taskId)

        if (taskIndex === -1) {
            console.error("⚠️  No task found")
            return;
        }

        this.taskList.splice(taskIndex, 1);
    }

    completeTask(taskId) {
        // Search for task with id and check
        const taskWithId = this.taskList.find((task) => task.id === taskId)

        if (taskWithId == null) {
            console.error("⚠️  No task found")
            return;
        }

        taskWithId.completed = true
    }

    filterTasks(filterCondition) {
        const filteredTaskList = this.taskList.filter(filterCondition)

        return TaskManager.#generateDisplayString(filteredTaskList)
    }
}

// Create a new task manager
const taskManager = new TaskManager();
// Add tasks
taskManager.addTask("Buy groceries");
taskManager.addTask("Read a book");
taskManager.addTask("Write code");
taskManager.addTask("Tyrese");
// List tasks
taskManager.listTasks(); // Should display all tasks
// Mark a task as completed
taskManager.completeTask(1);
// Delete a task
taskManager.deleteTask(2);
// Filter completed tasks
const completedTasks = taskManager.filterTasks((task) => task.completed);
console.log(completedTasks);
