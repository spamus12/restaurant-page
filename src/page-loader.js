// .src/page-loader.js
// This module governs the initial loading of page content
// and handles loading pages as they're accessed
import { loadMainPage } from "./load-main-page";


export const pageLoader = (function() {

    // Load the basic elements
    function loadBasic() {

        console.log("Loading basic elements...");

        // Get the main container
        const container = document.getElementById("content");

        // Display box
        const display = document.createElement("div");
        display.id = "display";
        container.appendChild(display);

        console.log("Basic elements loaded.");

    }

    // Load the main page
    function loadMain() {
        console.log("Loading main page...");
        loadMainPage();
        console.log("Main page elements loaded.");
    }

    return {
        loadBasic,
        loadMain,
    }
})();
