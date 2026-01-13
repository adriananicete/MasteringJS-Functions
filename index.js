// Function Definition or Function Declaration
function printThis() {
    console.log('Printing...')
}

printThis() // Call or Invoke a Function

// Function as a Expression
const printMe = function () {
    console.log('Print Me')
}

printMe()

// Parameters
function sum( a,b) {
    const result = a + b;
    return result;
}

// Arguments
const result = sum(5,5)
console.log(result)

function double(x) {
    return x * 2;
}

console.log(double(result)) 

// Default Parameters
function calc ( a , b = 0 ) {
    return 2 * ( a + b )
}

console.log(calc(2, 7))

// Rest Parameter
function calcThis( x, y, ...rest) {
    console.log(x,y, rest)
}

calcThis(1,2,3,4,5,6,7,8,9)

// Nested Function
function outer() {
    console.log("Outer")

    function inner() {
        console.log("Inner")
    }

    inner()
}

// to print the "Inner" you must need to invoke the parent function or main function
outer()

// you can return a function
function outer1() {
    console.log("Outer1")

    return function inner() {
        console.log("Inner1")
    }
}

const retFunc = outer1();
retFunc()


// Callback Function
const toCallBuz = true
function foo(func) {
    console.log('foo')

    toCallBuz && func()
}

function buz(){
    console.log('buz')
}

foo(buz)

// Pure Function
let greetingMsg = 'Hello '
function greeting(name) {
    return greetingMsg + name
}

console.log(greeting('adrian'))
console.log(greeting('adrian'))
 greetingMsg = 'Hola '
console.log(greeting('adrian'))

// Higher Order Function
function returnFunc() {
    return function () {
        console.log('Hello')
    }
}

const retFn = returnFunc()
retFn()


// Arrow Function
const greetMe = (greetingMsg) => greetingMsg + ' adrian';
console.log(greetMe('hello'))