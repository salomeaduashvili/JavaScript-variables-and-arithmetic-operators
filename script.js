// 1 დაწერეთ პროგრამა რომელიც კონსოლში გამოიტანს "Hello World" -ს.,
// 1 Write a program that prints "Hello World" in the console.

function helloWorld() {
  console.log("Hello, World");
}

helloWorld();

//2 შექმენით ცვლადი და მიანიჭეთ მას რიცხვი. დაბეჭდეთ ცვლადის მნიშვნელობა.,
//2 Create a variable and assign it a number. Print the value of the variable.,

function printVariable() {
  let x = 9;
  console.log(x);
}

printVariable();

//3 დაწერეთ პროგრამა ორი რიცხვის შესაკრებად და შედეგის გამოსატანად.,
//3 Write a program to add two numbers and display the result.,

function variablesSum() {
  let num1 = 9;
  let num2 = 7;
  let sum = num1 + num2;
  console.log(sum);
}

variablesSum();

//4 დაწერეთ პროგრამა რომელიც გამოაკლებს ორ რიცხვს ერთმანეთს და აჩვენებს შედეგს.
//4 Write a program that subtracts two numbers from each other and displays the result.

function subtractVariables() {
  let num1 = 17;
  let num2 = 9;
  let difference = num1 - num2;
  console.log(difference);
}

subtractVariables();

//5 დაწერეთ პროგრამა ორი რიცხვის გასამრავლებლად და შედეგის გამოსატანად.,
//5 Write a program to multiply two numbers and display the result.,

function multiplyVariables() {
  let num1 = 10;
  let num2 = 5;
  let multi = num1 * num2;
  console.log(multi);
}

multiplyVariables();

// 6 დაწერეთ პროგრამა ორი რიცხვის გასაყოფად და შედეგის გამოსატანად.,
// 6 Write a program to divide two numbers and display the result.,

function divideVariables() {
  let num1 = 9;
  let num2 = 3;
  let divide = num1 / num2;
  console.log(divide);
}

divideVariables();

// 7 დაწერეთ პროგრამა ორი რიცხვის გაყოფის ნაშთის გამოსათვლელად.,
// 7 Write a program to calculate the remainder of dividing two numbers.,

function remainder() {
  let x = 13;
  let y = 6;
  console.log(x % y);
}
remainder();

// 8 შექმენით ცვლადი და მიანიჭეთ მას სტრიქონი. ამობეჭდეთ სტრიქონის სიგრძე.,
// 8 Create a variable and assign it a string. Print the length of the string.,

function strLength() {
  let str = "Alex is a programmer";
  console.log(str.length);
}

strLength();

//9 დაწერეთ პროგრამა ორი სტრიქონის შესაერთებლად და შედეგის ჩვენების მიზნით.
//9 Write a program to concatenate two strings and display the result.

function concatenate() {
  let str1 = "Hello";
  let str2 = "World";
  console.log(`${str1}, ${str2}`);
}

concatenate();

//10 დაწერეთ პროგრამა სტრიქონის დიდ ასოებზე გადასაყვანად.,
//10 Write a program to convert a string to uppercase.,

function upperCase() {
  let myStr = "programming";
  console.log(myStr.toUpperCase());
}

upperCase();

//11 დაწერეთ პროგრამა სტრიქონის მცირე ასოზე გადასაყვანად.,
//11 Write a program to convert a string to lowercase.,

function lowCase() {
  let string = "SENtencE";
  console.log(string.toLowerCase());
}

lowCase();
