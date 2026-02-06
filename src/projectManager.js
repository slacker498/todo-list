// contains todos
class Project {
    constructor(name) {
        this.name = name;
        this.todoList = [];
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
if (ProjectManager.projectList.length == 0) {
    ProjectManager.projectList.push(new Project("Untitled Project"));
}


export {ProjectManager, Project, ToDo};