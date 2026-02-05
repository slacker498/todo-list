// contains todos
class Project {
    constructor(name) {
        this.name;
        this.todoList = [];
    }
}

class ToDo {
    constructor(title = "Untitled Todo", description = "", date = new Date(), priority = "high", notes = "", checkList = []) {
        this.title = title;
        this.description = description;
        this.date = date;
        this.priority = priority; // possible options: low, med, high
        this.notes = notes;
        this.checkList = checkList;
        this.isChecked = false;
    }

    // Sub-function to add a sub task to a todo object's check list
    createSubTask = function (task) {
        const taskObj = function() {
            const taskName = task;
            let isChecked = false;
            return {taskName, isChecked};
        }();
        checkList.push(taskObj);
    }
}

// contains projects
class ProjectManager {
    static projectList = [];
}

// Initial setup
ProjectManager.projectList.push(new Project("Untitled Project"));

export {ProjectManager, Project, ToDo};