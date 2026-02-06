import "./styles.css";
import {ProjectManager, Project, ToDo} from "./projectManager.js"
import { populateAsideWithProjects, populateContentSectionWithProjects } from "./domManager.js";

console.log("Webpack dev setup successful!");

// Initial test
const todo = new ToDo("Learn JS");
const project = new Project("Education");
project.todoList.push(todo);
ProjectManager.projectList.push(project);
window.projectManager = ProjectManager;
console.log(ProjectManager.projectList)


/**
 * Aside section project listing
 */
const asideProjectList = document.querySelector(".aside-projects");
populateAsideWithProjects(asideProjectList);

const content = document.querySelector("div#content");
populateContentSectionWithProjects(content)


/**
 * Create New Project button and dialog
 */
const newProjectBtn = document.querySelector("#new-project-btn");
const newProjectDialog = document.querySelector("#new-project-dialog");
newProjectBtn.addEventListener("click", () => {
    newProjectDialog.show();
})