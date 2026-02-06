let answer = document.getElementById("Answer");

function EnterNumber(num) {
    answer.value += num;
}

function EnterOperator(op) {
    let val = answer.value;
    if (
        val !== "" &&
        val[val.length - 1] !== "+" &&
        val[val.length - 1] !== "-" &&
        val[val.length - 1] !== "*" &&
        val[val.length - 1] !== "/"
    ) {
        answer.value += op;
    }
}

function EnterClear() {
    answer.value = "";
}

// function EnterEqual() {
//     let finalRes = eval(answer.value);
//     answer.value = finalRes;
// }
function calculate(exp) {
    let parts = exp.split(/[\+\-\*\/]/);
    let numbers = [];
    let res=0
    for (let i = 0; i < parts.length; i++) {
        numbers.push(Number(parts[i]));
    }

    let operators = exp.replace(/[0-9.]/g, "").split("");
    for (let i = 0; i < operators.length; i++) {
      switch(operators[i]){
        case "*":
             res=numbers[i]*numbers[i+1];
             break;
             case "/":
            res=numbers[i]/numbers[i+1];
            break;
            default:
                continue
      }
      numbers.splice(i,2,res)
      operators.splice(i,1)
    }

    let result = numbers[0];

    for (let i = 0; i < operators.length; i++) {
        if (operators[i] === "+") {
            result += numbers[i + 1];
        } else {
            result -= numbers[i + 1];
        }
    }

    return result;
}
function EnterEqual() {
        answer.value = calculate(answer.value);
    
}
