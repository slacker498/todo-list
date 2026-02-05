import "./styles.css";
import {ProjectManager, Project, ToDo} from "./projectManager.js"

console.log("Webpack dev setup successful!");

// Initial test
const todo = new ToDo("Learn JS");
const project = new Project("Education");
project.todoList.push(todo);
ProjectManager.projectList.push(project);
window.projectManager = ProjectManager;
console.log(ProjectManager.projectList)