// .src/page-loader.js
// This module governs the initial loading of page content
// and handles loading pages as they're accessed
import { loadMainPage } from "./load-main-page";


export const pageLoader = (function() {

    // Load the main page
    function loadMain() {
        console.log("Loading main page.");
        loadMainPage();
    }

    return {
        loadMain,
    }
})();
