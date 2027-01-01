

// StrictnullCheck
// let title:string = "anshu"
// title = undefined           // in tsconfig.json  "strict": false, krne pe title = undefined (not error)  but "strict": true, (error) on title = undefined 

let subtitle: string | undefined = undefined      // simply say it Can be String ("anshu") or it can be Undefined   not error



// void: function doesn't return a useful value USE void
function log(msg: string) : void {  // not return anything just return void
    console.log(msg)
}

// never return (when ur fun never return any value so u can use never)
// function fail(msg: string) : never {
//     throw new Error(msg)
// }


// DO NOT USE ANY -> TRY TO IGNORE AS MUCH AS POSSIBLE      
const valueAny : any = JSON.parse('{"x" : 2}')
console.log(valueAny)
//valueAny.notThere.toFixed(2)  // this compiles but can break/explode at runtime



// ANY ANY-> say to ts "Is variable ke type ki checking mat karo, mujhe kuch bhi store karne do."
let anyValue: any = 10;

anyValue = 10;          // prev value ignore
anyValue = "Anshu";    // igonre
anyValue = true;       // output -> true

console.log(anyValue)