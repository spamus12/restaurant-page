// .src/load-main-page.js
// Load the main page through DOM


export const loadMainPage = function() {
    
    // Get the main display box
    const display = document.getElementById("display");

    // Main header with restaurant name
    const restaurantName = document.createElement("h1");
    restaurantName.textContent = "Clockwise Burger Grill";
    display.appendChild(restaurantName);

    // Quote
    const customerQuote = document.createElement("div");
    customerQuote.classList.add("section");

    const quoteText = document.createElement("p");
    quoteText.textContent = "\"This place has absolutely the best cheeseburgers literally ever made.\"";

    const quoteName = document.createElement("p");
    quoteName.textContent = "-Evve";

    customerQuote.appendChild(quoteText);
    customerQuote.appendChild(quoteName);
    display.appendChild(customerQuote);

}
