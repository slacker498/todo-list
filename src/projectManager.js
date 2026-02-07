// contains todos
class Project {
    constructor(name) {
        this.name = name;
        this.todoList = [];
    }

    getPosition(todoToFind) {
        let cnt = 0;
        for (let todo of this.todoList) {
            if (todo.id == todoToFind.id) {
                return cnt;
            }
            cnt++;
        }
    }

    deleteToDo(todoToBeDeleted) {
        let pos = 0;
        this.todoList.forEach( (todo) => {
            if (todoToBeDeleted == todo) {
                this.todoList.splice(pos, 1);
                return;
            }
            pos++;
        })
    }
}

class ToDo {
    constructor(title = "Untitled Todo", description = "", date = new Date(), priority = "high", notes = "", checkList = []) {
        this.title = title;
        this.description = description;
        this.dueDate = date;
        this.priority = priority; // possible options: low, med, high
        this.notes = notes;
        this.checkList = checkList;
        this.isChecked = false;

        this.id = crypto.randomUUID();
    }

    // Sub-function to add a sub task to a todo object's check list
    createSubTask = function (task, isDone = false) {
        const taskObj = function() {
            const taskName = task;
            let isChecked = isDone;
            return {taskName, isChecked};
        }();
        this.checkList.push(taskObj);
    }

    deleteSubTask = (taskToBeDeleted) => {
        let pos = 0;
        this.checkList.forEach( (task) => {
            if (taskToBeDeleted == task) {
                this.checkList.splice(pos, 1);
                return;
            }
            pos++;
        });
    }

}

// contains projects
class ProjectManager {
    static theme = "light"; // not to be saved since is extra
    static projectList = [];

    static deleteProject(projectToBeDeleted) {
        let pos = 0;
        ProjectManager.projectList.forEach( (project) => {
            if (projectToBeDeleted == project) {
                ProjectManager.projectList.splice(pos, 1);
                return;
            }
            pos++;
        })
    }
}

// Initial setup
const projectManagerInitSetup = function() {
    if (ProjectManager.projectList.length == 0) {
        ProjectManager.projectList.push(new Project("Untitled Project"));
        console.log("page has been initialized")
    }
}
export {ProjectManager, Project, ToDo, projectManagerInitSetup};