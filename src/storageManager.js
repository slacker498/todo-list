import { ProjectManager, Project, ToDo } from "./projectManager.js"

function storageAvailable(type) {
  let storage;
  try {
    storage = window[type];
    const x = "__storage_test__";
    storage.setItem(x, x);
    storage.removeItem(x);
    return true;
  } catch (e) {
    return (
      e instanceof DOMException &&
      e.name === "QuotaExceededError" &&
      // acknowledge QuotaExceededError only if there's something already stored
      storage &&
      storage.length !== 0
    );
  }
}

const storeData = function() {
    if (storageAvailable("localStorage")) {
      localStorage.removeItem("projectManager");
      localStorage.setItem("projectManager", JSON.stringify(ProjectManager.projectList));
    }

}

const loadData = function() {
  if (storageAvailable("localStorage") && localStorage["projectManager"]) {
      let projectManagerList = JSON.parse(localStorage.getItem("projectManager"));
      ProjectManager.projectList = [];

      for (let project of projectManagerList) {
        ProjectManager.projectList.push(new Project(project["name"]));

        const currentProject = ProjectManager.projectList.at(-1);
        project["todoList"].forEach( (todo) => {
            const currToDo = new ToDo(todo.title,
                                      todo.description,
                                      new Date(todo.dueDate),
                                      todo.priority,
                                      todo.notes
            );
            currToDo.id = todo.id;
            currToDo.isChecked = todo.isChecked;
            todo.checkList.forEach( (subTask) => {
              currToDo.createSubTask(subTask.taskName, subTask.isChecked);
            });
            currentProject.todoList.push(currToDo);
        });
      }

    }
}

const clearLocalStorage = function() {
  localStorage.removeItem("projectManager");
};

export {storeData, loadData, clearLocalStorage};