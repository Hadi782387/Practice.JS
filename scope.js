// scope in javascript
// Global scope
function testScope() {
    var localVar = "I am local";
    console.log(localVar); // Accessible here
}

// function scope
testScope();
console.log(localVar); // Uncaught ReferenceError: localVar is not defined


// Block scope
if (true) {
    let blockVar = "I am block scoped";
    console.log(blockVar); // Accessible here
}


// var is function scoped 


//exexution context is process of code being executed that execution context is created

function abcd(){
    var a = 12
    let b = 13;
    let c = 14;

    // .....
    // this is execution context
    //
}


// lexical scope 
// this is clossure
function abcd(){
    let a = 12;
     function efgh(){
        console.log(a); /// lexical scope
     }
}
efgh();

// dynamic scope is not present in javascript


// closure is combination of function and lexical scope

function myfunction(){
    let a = 10; 
    return function(){
        console.log(a); // closure
    }
} 
let innerFunction = myfunction();
innerFunction(); 