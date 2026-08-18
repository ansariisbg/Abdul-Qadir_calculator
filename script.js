let display = document.getElementById("display");

// Add value to display
function appendValue(value) {

    if (display.value === "0" && !isNaN(value)) {
        display.value = value;
    } 
    else {
        display.value += value;
    }
}

// Clear display
function clearDisplay() {
    display.value = "0";
}

// Delete last character
function deleteLast() {

    if (display.value.length > 1) {
        display.value = display.value.slice(0, -1);
    } 
    else {
        display.value = "0";
    }
}

// Calculate result
function calculate() {

    try {

        let expression = display.value;

        // Prevent calculation of an empty expression
        if (expression === "") {
            return;
        }

        // Convert percentage
        expression = expression.replace(
            /(\d+(\.\d+)?)%/g,
            "($1/100)"
        );

        let result = Function(
            '"use strict"; return (' + expression + ')'
        )();

        if (!isFinite(result)) {
            display.value = "Error";
        } 
        else {
            display.value = result;
        }

    } 
    catch (error) {
        display.value = "Error";
    }
}

// Keyboard support
document.addEventListener("keydown", function(event) {

    const key = event.key;

    // Numbers and operators
    if (
        (key >= "0" && key <= "9") ||
        key === "+" ||
        key === "-" ||
        key === "*" ||
        key === "/" ||
        key === "." ||
        key === "%"
    ) {

        appendValue(key);
    }

    // Enter or =
    else if (key === "Enter" || key === "=") {

        calculate();
    }

    // Backspace
    else if (key === "Backspace") {

        deleteLast();
    }

    // Escape
    else if (key === "Escape") {

        clearDisplay();
    }
});