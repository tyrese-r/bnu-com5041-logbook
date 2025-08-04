class Task {
    // Counter for the 
    static #idCounter = 0; 

    constructor(description, priority, dueDate, completed = false) {
        this.id = Task.#idCounter
        Task.#idCounter += 1;
        this.description = description
        this.completed = completed
        this.priority = priority
        this.dueDate = dueDate
    }
}

class TaskManager {
    taskList = []

    static #generateDisplayString(taskList, view) {
        switch (view) {
            case "due":
                taskList.sort((a, b) => a.dueDate - b.dueDate)
                break;
            case "priority":
                taskList.sort((a, b) => b.priority - a.priority)
                break;
            default:
                taskList.sort((a, b) => a.id - b.id)
                break;
        }
        return taskList.map(
                    (task) => `${task.id} - ${task.completed ? '🟢' : '❌'} ${task.description} | Priority: ${task.priority} | Due: ${task.dueDate.toLocaleString()}`
                ).join('\n')
    }

    addTask(taskDescription, priority, dueDate) {
        this.taskList.push(new Task(taskDescription, priority, dueDate))
    }

    listTasks(view = "") {
        console.log(TaskManager.#generateDisplayString(this.taskList, view))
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
taskManager.addTask("Buy groceries", 99, new Date('2026-08-01'));  // This will set it to 00:00 UTC if no specific time is used
taskManager.addTask("Read a book", 25, new Date('2026-08-10'));
taskManager.addTask("Write code", 0, new Date('2025-08-02'));
taskManager.addTask("Tyrese", 20, new Date('2025-08-05'));

// Mark a task as completed
taskManager.completeTask(1);
// Delete a task
taskManager.deleteTask(2);

taskManager.addTask("Alpha task", 1, new Date('2025-08-11'));
taskManager.addTask("Bravo task", 2, new Date('2025-08-12'));
taskManager.addTask("Charlie task", 3, new Date('2025-08-13'));
// Filter completed tasks
const completedTasks = taskManager.filterTasks((task) => task.completed);
console.log("\nCompleted tasks:");
console.log(completedTasks);

// List tasks
console.log("\nTasks sorted by due soon")
taskManager.listTasks("due"); // Should display all tasks
console.log("\nTasks sorted by priority")
taskManager.listTasks("priority"); // Should display all tasks
console.log("\nTasks sorted by id")
taskManager.listTasks(); // Should display all tasks
