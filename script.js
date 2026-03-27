function appendToDisplay(value) {
    let display = document.getElementById("display");
    display.value += value;
}

function clearDisplay() {
    let display = document.getElementById("display");
    display.value = "";
}

function calculate() {
    try {
        let display = document.getElementById("display");
        let expression = display.value;

        let match = expression.match(/^(\d+)\s*([+\-*/])\s*(\d+)$/);

        if (match) {
            let num1 = parseInt(match[1]);
            let num2 = parseInt(match[3]);

            if (num1 < 50 && num2 < 50) {
                display.value = "bitch thats too basic";
                return;
            }
        }

        display.value = eval(expression);

    } catch (error) {
        display.value = "Error";
    }
}