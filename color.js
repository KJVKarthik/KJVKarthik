// Array containing all possible hexadecimal characters (0-9 and A-F)
const hex = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, "A", "B", "C", "D", "E", "F"];

// Get references to the button and the color display element
const btn = document.getElementById('btn');
const colorDisplay = document.getElementById('colorDisplay');

// Add an event listener to the button
btn.addEventListener('click', function() {
    let hexColor = "#"; // Start the hex color string

    // Loop 6 times to build a 6-digit hex color
    for (let i = 0; i < 6; i++) {
        hexColor += hex[getRandomNumber()];
    }

    // Set the body background style to the new color
    document.body.style.backgroundColor = hexColor;
    
    // Update the text to display the new color code
    colorDisplay.textContent = hexColor;
});

// Helper function to get a random index from the hex array
function getRandomNumber() {
    // Math.random() gives a number between 0 (inclusive) and 1 (exclusive)
    // Multiplying by hex.length and using Math.floor ensures a whole number index
    return Math.floor(Math.random() * hex.length);
}