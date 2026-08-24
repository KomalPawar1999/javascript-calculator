const display = document.getElementById("display");

const historyList = document.getElementById("historyList");

const clearHistory = document.getElementById("clearHistory");

const buttons = document.querySelectorAll(".buttons button");

buttons.forEach(function (button) {
    button.addEventListener("click",function(){
        // Clear button
        if(button.id === "clear"){
            display.value = "";
        }

        // Backspace
        else if(button.id === "backspace"){
            display.value = display.value.slice(0, -1);
        }

        // Equal button
        
        else if (button.id === "equals"){

            if(display.value === ""){
                return;
            }

            let expression = display.value;

            // Percentage
            let percentMatch = expression.match(/^(\d+\.?\d*)([+\-×÷])(\d+\.?\d*)%$/
            );

            if (percentMatch){
                const firstNumber = parseFloat(percentMatch[1]);
                const operator = percentMatch[2];
                const secondNumber = parseFloat(percentMatch[3]);

                let result;

                if (operator === "+"){
                    result = firstNumber + (firstNumber * secondNumber / 100);
                }
                else if (operator === "-"){
                    result = firstNumber - (firstNumber * secondNumber / 100);
                }
                else if (operator === "×") {
                result = firstNumber * (secondNumber / 100);
                }
                else if (operator === "÷") {
                    result = firstNumber / (secondNumber / 100);
                }

                if (result !== undefined && Number.isFinite(result)){

                    display.value = result;

                    saveHistory(expression, result);
                } else{
                    display.value = "Error";
                }

                return;
            }
            
            // Normal calculation
            expression = expression.replaceAll("×", "*");
            expression = expression.replaceAll("÷", "/");

        try {
            const result = eval(expression);

            if(!Number.isFinite(result)){
                display.value = "Error";
            }else{
                display.value = result;

                saveHistory(expression, result);
            }
            
        } catch (error) {
            display.value = "Error";
        }
    }

    // Percentage
    else if (button.textContent.trim() === "%") {

    if (display.value === "") {
        return;
    }

    // Just add % to the current expression
    const lastCharacter = display.value.slice(-1);

    if (!"+-×÷%".includes(lastCharacter)) {
        display.value += "%";
    }
}

        // Operator
        else if (button.classList.contains("operator")){
            if (display.value === ""){
                return;
            }
            let lastCharacter = display.value.slice(-1);
            // If last character is already an operator,
            //replace it with the new operator
            if ("+-×÷%".includes(lastCharacter)){
                display.value = display.value.slice(0, -1) + button.textContent;
            }else{
                display.value += button.textContent;
            }   
        }

        //Decimal
        else if(button.textContent === "."){
            let currentNumber = display.value.split(/[+-×÷%]/).pop();

            if(!currentNumber.includes(".")){
                display.value += ".";
            }
        }

        // Numbers
        else{
            display.value += button.textContent;
        }
    });
});

document.addEventListener("keydown", function(event){
    const key = event.key;

    //Numbers
    if(key >="0" && key <= "9"){
        display.value += key;
    }

    // Decimal
    else if(key === "."){
        const currentNumber = display.value.split(/[+-×÷%]/).pop();
        if (!currentNumber.includes(".")){
            display.value += ".";
        }
    }

    //Operators
    else if (key === "+" || key === "-" || key === "*" || key ==="/"){
        if (display.value === ""){
            return;
        }
        let operator = key;

        if (key === "*"){
            operator = "×"
        }

        if (key === "/") {
            operator = "÷";
        }

        const lastCharacter = display.value.slice(-1);
        if("+-×÷%".includes(lastCharacter)){
           display.value = display.value.slice(0, -1) + operator;
        } else {
            display.value += operator;
        }
    }

    // Percentage
     else if (key === "%"){
        if(display.value === ""){
            return;
        }

        const lastCharacter = display.value.slice(-1);
        if(!"+-×÷%".includes(lastCharacter)){

            display.value += "%";
        }
     }

    // Enter = Calculate
    else if (key === "Enter"){
        document.getElementById("equals").click();

    }

    // Backspace
    else if (key === "Backspace"){
        document.getElementById("backspace").click();
    }

    //Escape = Clear
    else if (key === "Escape"){
        document.getElementById("clear").click();
    }
});

function saveHistory(expression, result){

    const calculation = {
        expression: expression,
        result: result
    };

    let history = JSON.parse(localStorage.getItem("calculatorHistory")) || [];

    history.push(calculation);

    localStorage.setItem("calculatorHistory", JSON.stringify(history));
}

function displayHistory(){

    let history = JSON.parse(localStorage.getItem("calculatorHistory")) || [];

    historyList.innerHTML = "";
    history.forEach(function(calculation){
        const li = document.createElement("li");
        li.textContent = `${calculation.expression} = ${calculation.result}`;
        historyList.appendChild(li);
    });
}

displayHistory();

clearHistory.addEventListener("click", function(){
    localStorage.removeItem("calculatorHistory");
    historyList.innerHTML = "";
});

const themeToggle = document.getElementById("themeToggle");

themeToggle.addEventListener("click", function(){
    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")){
        themeToggle.textContent = "☀️ Light Mode";

        localStorage.setItem("theme", "dark");
    }else{
        themeToggle.textContent = "🌙 Dark Mode"

        localStorage.setItem("theme", "light");
    }
});


