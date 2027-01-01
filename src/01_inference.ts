// goal -> understand when to let Typescript infer types
// ts -> know js very well
// When ts will writes the tpes / u are going to write

let count =  0;  // You didn't write : number, but TypeScript understands:

let couunt: number = 0;

let countt = 0;
countt = 10;       // valid
countt = 100;      // valid
countt = "50";     // error


let num = 0;               // Inferred type  -> number
const site = "exclusive";  // inferred --> "exclusive"

// site get the exact "exclusive" type ? why
// because const cannot be reassigned

const sitee =  "exclusive"; 
sitee =  "other";   // error


// COMPARE

let username =  "Anshu";    // Type: string

const sittte = "exclusive";   //Type:  "exclusive"      "exclusive" means only that exact string.


// 3. Array Type Inference

const scores = [10,20,30];

const score: number[] = [10,20,30]  // Typescript understands

score.push(40); // valid

score.push("50"); // Error


// 4. Function Type Annotation
export function add(a:number, b:number) : number {
    return a + b;
}

console.log(add(10, 5));  // valid

console.log(add("5", 10));  // Error  (why because "5" a is string, not a number)


// TypeScript understand the return type is number
export function sum(a:number, b:number) {             // You can write number: explixitly its make you clear and readability
    return a + b;
}


//5. Union Types – When a variable accepts multiple types
// OR
let maybe: string|number

maybe = Math.random() > 0.5 ? "test" : 10   // (ternary operator)

maybe = 10  // valid
maybe = 100  // valid
maybe = "allow"   // valid

maybe = true  // Error 
