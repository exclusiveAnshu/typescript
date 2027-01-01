"use strict";
// TYPES
let age = 21;
console.log(age);
let username = "Anshu";
let isCreater = true;
console.log(isCreater);
const big = 2n ** 63n - 1n;
console.log(big);
// Operator '+' cannot be applied to types 'number' and 'bigint'.
// const mixed = age + big
const TOKEN = Symbol('TOKEN'); // Returns a new unique Symbol value
console.log(TOKEN);
// function
function YearsToDay(Years) {
    return Years * 365;
}
console.log(username.toUpperCase());
console.log(YearsToDay(5)); //365 * 5   // "5"  passing to a string this is not work
