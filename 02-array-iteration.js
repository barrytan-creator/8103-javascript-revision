let numbers = [1, 3, 5, 7, 10, 11, 15];
let total = 0;
// order of precedence
// variable sub (only for the right side of the =)
// arth operators 
// - * / %
//  + -
// assignment
for (let n of numbers) {
    total = total + n;
}
console.log(total);