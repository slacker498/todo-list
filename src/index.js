import "./styles.css";
import {ProjectManager, Project, ToDo} from "./projectManager.js"
import { populateAsideWithProjects, populateContentSectionWithProjects, loadProjectsPage } from "./domManager.js";

console.log("Webpack dev setup successful!");

// Initial test
const todo = new ToDo("Learn JS", 
                        "For school",
                    new Date(),
                "low",
            "Odin project and stuff",
        []);
todo.createSubTask("leave your girlfriends");
todo.createSubTask("leave my Nana Adwoa");
todo.isChecked = true;
const project = new Project("Education");
project.todoList.push(todo);
ProjectManager.projectList.push(project);
window.projectManager = ProjectManager;
console.log(ProjectManager.projectList)

loadProjectsPage();
