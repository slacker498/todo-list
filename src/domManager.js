import {ProjectManager, Project, ToDo} from "./projectManager.js"

const asideProjectList = document.querySelector(".aside-projects");
const newProjectDialog = document.querySelector("#new-project-dialog");
const content = document.querySelector("div#content");
const projects = content.querySelector("div#projects");


const populateAsideWithProjects = (asideList) => {
    asideList.innerHTML = "";
    ProjectManager.projectList.forEach( (project) => {
        const projectLi = document.createElement("li");
        projectLi.innerHTML = `
            <p>
                <svg id="project-ico" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><title>equal-box</title><path d="M17,16V14H7V16H17M19,3A2,2 0 0,1 21,5V19A2,2 0 0,1 19,21H5C3.89,21 3,20.1 3,19V5C3,3.89 3.89,3 5,3H19M17,10V8H7V10H17Z" /></svg>
                ${project.name}
            </p>
        `;

        projectLi.addEventListener("click", () => {
            populateContentSectionWithTodos(content, project);
        });

        asideList.append(projectLi);
    });
}

const populateContentSectionWithTodos = (content, project) => {
    content.innerHTML = "";

    const backButton = document.createElement("button"); 
    backButton.classList.add("back-button")
    backButton.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><title>less-than</title><path d="M18.5,4.14L19.5,5.86L8.97,12L19.5,18.14L18.5,19.86L5,12L18.5,4.14Z" /></svg>`;

    backButton.addEventListener("click", () => {
        populateContentSectionWithProjects(content);
    });

    const projectH1 = document.createElement("h1");
    projectH1.textContent = project.name;

    const tasksCountP = document.createElement("p");
    let taskCnt = project.todoList.length;
    tasksCountP.innerHTML = `
        <svg class="task-cnt-svg" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><title>timeline-check</title><path d="M4 8H2V2H4V8M2 22H4V16H2V22M3 10C1.9 10 1 10.9 1 12C1 13.11 1.9 14 3 14C4.11 14 5 13.11 5 12C5 10.9 4.11 10 3 10M24 6V18C24 19.11 23.11 20 22 20H10C8.9 20 8 19.11 8 18V14L6 12L8 10V6C8 4.89 8.9 4 10 4H22C23.11 4 24 4.89 24 6M19.75 10.33L18.59 8.92L15 12.5L13.41 10.92L12.25 12.08L15 15.08L19.75 10.33Z" /></svg>
        <p>${(taskCnt == 1)? taskCnt + " ToDo": taskCnt + " ToDos"}</p>
        <style>
            svg.task-cnt-svg {width: 30px;}
        </style>
    `;
    tasksCountP.style.display = "flex";
    tasksCountP.style.gap = "10px";
    tasksCountP.style.alignItems = "center";

    const todosList = document.createElement("ul");
    todosList.style.margin = "20px"
    project.todoList.forEach( (todo) => {
        const todoLi = document.createElement("li");
        todoLi.classList.add("todoInProject");
        todoLi.innerHTML = `
            <input type="checkbox" value="checked">
            <p>${todo.title}</p>
            <p><b>Due:</b> ${todo.dueDate.toUTCString()}</p>
            <div class="options">
                <svg class="todo-edit-btn" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><title>pencil</title><path d="M20.71,7.04C21.1,6.65 21.1,6 20.71,5.63L18.37,3.29C18,2.9 17.35,2.9 16.96,3.29L15.12,5.12L18.87,8.87M3,17.25V21H6.75L17.81,9.93L14.06,6.18L3,17.25Z" /></svg>
                <svg class="delete-btn" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><title>delete</title><path d="M19,4H15.5L14.5,3H9.5L8.5,4H5V6H19M6,19A2,2 0 0,0 8,21H16A2,2 0 0,0 18,19V7H6V19Z" /></svg>
            </div>
        `;

        switch(todo.priority) {
            case "low":
                todoLi.style.backgroundColor = "#b0f59b";
                break;
            case "med":
                todoLi.style.backgroundColor = "#edcc4d";
                break;
            case "high":
                todoLi.style.backgroundColor = "rgb(247,193,193)";
                break;
        }

        todosList.append(todoLi);

        todoLi.querySelector(".todo-edit-btn").addEventListener("click", () => {
            populateTodoPage(content, project, todo);
        });
    });
    const addTodoLi = document.createElement("li");
    addTodoLi.classList.add("todoInProject");
    addTodoLi.innerHTML = `
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><title>plus-circle</title><path d="M17,13H13V17H11V13H7V11H11V7H13V11H17M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2Z" /></svg>
            <p>Add Task</p>
    `;
    todosList.append(addTodoLi);

    content.append(backButton, projectH1, tasksCountP, todosList);

}

const populateContentSectionWithProjects = (content) => {
    content.innerHTML = "";
    projects.innerHTML = "";
    const projectsH1 = document.createElement("h1");
    projectsH1.textContent = "My Projects";
    content.append(projectsH1);
    ProjectManager.projectList.forEach( (project) => {
        const projectDiv = document.createElement("div");
        projectDiv.innerHTML = `
            <div>
                <svg id="project-ico" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><title>equal-box</title><path d="M17,16V14H7V16H17M19,3A2,2 0 0,1 21,5V19A2,2 0 0,1 19,21H5C3.89,21 3,20.1 3,19V5C3,3.89 3.89,3 5,3H19M17,10V8H7V10H17Z" /></svg>
                <h2>${project.name}</h2>
            </div>
            <div class="options">
                <svg class="rename-btn" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><title>form-textbox</title><path d="M17,7H22V17H17V19A1,1 0 0,0 18,20H20V22H17.5C16.95,22 16,21.55 16,21C16,21.55 15.05,22 14.5,22H12V20H14A1,1 0 0,0 15,19V5A1,1 0 0,0 14,4H12V2H14.5C15.05,2 16,2.45 16,3C16,2.45 16.95,2 17.5,2H20V4H18A1,1 0 0,0 17,5V7M2,7H13V9H4V15H13V17H2V7M20,15V9H17V15H20Z" /></svg>
                <svg class="delete-btn" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><title>delete</title><path d="M19,4H15.5L14.5,3H9.5L8.5,4H5V6H19M6,19A2,2 0 0,0 8,21H16A2,2 0 0,0 18,19V7H6V19Z" /></svg>
            </div>
        `;

        projectDiv.querySelector("div").addEventListener("click", () => {
            populateContentSectionWithTodos(content, project);
        });

        // Rename button functionality
        const renameBtn = projectDiv.querySelector(".rename-btn");
        renameBtn.addEventListener("click", () => {
            const projectH2 = projectDiv.querySelector("h2");
            const projectInput = document.createElement("input");

            projectInput.value = projectH2.textContent;
            projectH2.textContent = "";
            projectH2.append(projectInput);
            projectInput.focus();

            projectInput.addEventListener("keypress", (event) => {
                if (event.key == "Enter") {
                    projectH2.innerHTML = "";
                    projectH2.textContent = projectInput.value;
                    project.name = projectInput.value;
                    populateAsideWithProjects(asideProjectList);
                }
            });

            projectInput.addEventListener("focusout", () => {
                projectH2.innerHTML = "";
                projectH2.textContent = projectInput.value;
                project.name = projectInput.value;
                populateAsideWithProjects(asideProjectList);
            })

        });

        // Delete button functionality
        const deleteBtn = projectDiv.querySelector(".delete-btn");
        deleteBtn.addEventListener("click", () => {
            projectDiv.remove();
            ProjectManager.deleteProject(project);
            populateAsideWithProjects(asideProjectList);
        });

        projects.append(projectDiv);
    });

    // 'Add project' div
    const addProjectDiv = document.createElement("div");
    addProjectDiv.id = "add-project-box";
    addProjectDiv.innerHTML = `
        <div>
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><title>plus</title><path d="M19,13H13V19H11V13H5V11H11V5H13V11H19V13Z" /></svg>
        </div>
    `;

    addProjectDiv.addEventListener("click", () => {
        newProjectDialog.show();
    });

    projects.append(addProjectDiv);
    content.append(projects);
    
}

const populateTodoPage = function(content, project, todo) {
    content.innerHTML = "";

    const backButton = document.createElement("button"); 
    backButton.classList.add("back-button")
    backButton.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><title>less-than</title><path d="M18.5,4.14L19.5,5.86L8.97,12L19.5,18.14L18.5,19.86L5,12L18.5,4.14Z" /></svg>`;

    backButton.addEventListener("click", () => {
        populateContentSectionWithTodos(content, project);
    });

    const todoTitleH1 = document.createElement("h1");
    todoTitleH1.textContent = todo.title;

    const form = document.createElement("form");
    form.innerHTML = `
        <ul>
            <li>
                <label for="title">Title: </label>
                <input type="text" id="title" name="title" minlength="1" maxlength="20" value="${todo.title}">
            </li>
            <li>
                <label for="desc">Description: </label>
                <input type="text" id="desc" name="desc" value="${todo.description}">
            </li>

            <li>
                <label for="date">Due Date: </label>
                <input type="datetime-local" id="date" name="date" value="${todo.dueDate.toISOString()}">
            </li>
            <li>
                <label for="priority">Priority: </label>
                <select id="priority" name="priority">
                    <option value="low">Low</option>
                    <option value="med">Medium</option>
                    <option value="high" selected>High</option>
                </select>
            </li>
            <li>
                <label for="notes">Notes: </label>
                <textarea id="notes" name="notes"></textarea>
            </li>
            <li>
                <label for="checlist">[Optional] CheckList / Sub-tasks: </label>
                
                <div class="options">
                    <svg class="todo-edit-btn" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><title>pencil</title><path d="M20.71,7.04C21.1,6.65 21.1,6 20.71,5.63L18.37,3.29C18,2.9 17.35,2.9 16.96,3.29L15.12,5.12L18.87,8.87M3,17.25V21H6.75L17.81,9.93L14.06,6.18L3,17.25Z" /></svg>
                    <svg class="delete-btn" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><title>delete</title><path d="M19,4H15.5L14.5,3H9.5L8.5,4H5V6H19M6,19A2,2 0 0,0 8,21H16A2,2 0 0,0 18,19V7H6V19Z" /></svg>
                </div>
            </li>
        </ul>
        <button type="submit">Save</button>
        
    `;
    content.append(backButton, todoTitleH1, form)

};


const loadProjectsPage = () => {

};

export {populateAsideWithProjects, populateContentSectionWithProjects};