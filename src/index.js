import "./styles.css";
import {ProjectManager, Project, ToDo} from "./projectManager.js"
import { populateAsideWithProjects, populateContentSectionWithProjects, loadProjectsPage } from "./domManager.js";
import { storeData, loadData } from "./storageManager.js";

console.log("Webpack dev setup successful!");

// for development purposes
window.storeData = storeData;
window.loadData = loadData;
window.projectManager = ProjectManager;

loadProjectsPage();
