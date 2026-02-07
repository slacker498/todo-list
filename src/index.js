import "./styles.css";
import {ProjectManager, Project, ToDo} from "./projectManager.js"
import { populateAsideWithProjects, populateContentSectionWithProjects, loadProjectsPage } from "./domManager.js";
import { storeData, loadData } from "./storageManager.js";

console.log("Webpack dev setup successful!");

// Theme styling
const themeBtn = document.querySelector("#theme-toggle");
themeBtn.addEventListener("click", () => {
    if (ProjectManager.theme == "light") {
        document.documentElement.className = "dark";
        ProjectManager.theme = "dark";
    }
    else {
        document.documentElement.className = "light";
        ProjectManager.theme = "light";
    }
})

// for development purposes
window.storeData = storeData;
window.loadData = loadData;
window.projectManager = ProjectManager;

loadProjectsPage();
