// function is a resuable chunk of code
function hello() {
    console.log("Hello world");
}

hello();
hello();
hello();

// but a function can do data processing
// in other words, a functions can recieve data and give back processed data

// a function, given two numbers as data, and the result is their sum
// 1. define the function name
// 2. put the recieved data between the ( )  -- assign the recieved data
//    any variable name you want
// 3. arrive at the answer
// 4. return the answer (aka the result of the function)
function addTwo(number1, number2) {
    let answer = number1 + number2;
    return answer;
}

let ans = addTwo(4,5);
console.log(ans);

console.log(addTwo(5,10));