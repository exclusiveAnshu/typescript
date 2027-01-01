// TYPES
let age:number = 21;
console.log(age);

let username:String = "Anshu";
let isCreater:boolean = true;
console.log(isCreater);


const big : bigint = 2n ** 63n -1n;
console.log(big);


// Operator '+' cannot be applied to types 'number' and 'bigint'.
// const mixed = age + big


const TOKEN: unique symbol = Symbol('TOKEN') // Returns a new unique Symbol value
console.log(TOKEN);


// function
function YearsToDay(Years: number) : number {
    return Years * 365;
}

console.log(username.toUpperCase());
console.log(YearsToDay(5));  //365 * 5   // "5"  passing to a string this is not work

