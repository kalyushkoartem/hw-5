let choice = "сік";

switch (choice) {
  case "кава":
    console.log("Ви обрали каву.");
    break;
  case "чай":
    console.log("Ви обрали чай.");
    break;
  case "сік":
    console.log("Ви обрали сік.");
    break;
  default:
    console.log("Ви нічого не обрали");
}

let day = "понеділок";

switch (day.toLowerCase()) {
  case "понеділок":
  case "вівторок":
  case "середа":
  case "четвер":
  case "п'ятниця":
    console.log("Робочий");
    break;
  case "субота":
  case "неділя":
    console.log("Вихідний");
    break;
  default:
    console.log("Помилка");
}

let month = 4;

switch (month) {
  case 12:
  case 1:
  case 2:
    console.log("Зима");
    break;
  case 3:
  case 4:
  case 5:
    console.log("Весна");
    break;
  case 6:
  case 7:
  case 8:
    console.log("Літо");
    break;
  case 9:
  case 10:
  case 11:
    console.log("Осінь");
    break;
  default:
    console.log("Місяць не знайдено");
}

let color = "червоний";

switch (color.toLowerCase()) {
  case "червоний":
    console.log("Стоп");
    break;
  case "зелений":
    console.log("Йти");
    break;
  case "жовтий":
    console.log("Чекати");
    break;
  default:
    console.log("Такого кольора не знайдено");
}

let number1 = 10;
let number2 = 5;
let operator = "/"; 

let result;

if (operator === "+") {
    result = number1 + number2;
} else if (operator === "-") {
    result = number1 - number2;
} else if (operator === "*") {
    result = number1 * number2;
} else if (operator === "/") {
    if (number2 === 0) {
        console.log("ділення на нуль неможливе!");
    } else {
        result = number1 / number2;
    }
} else {
    console.log("Невідомий оператор");
}

if (result !== undefined) {
    console.log(result);
}