//#Part one
//question 1 
let string = '123'
let num = Number(string) //using number object
// let num = +string
num += 7
console.log(num)

console.log("==========")
//question 2
let input = 0
if (Boolean(input) == false) {
    console.log('invalid');
}
console.log("==========")

//question 3
for (let i = 0; i < 10; i++) {
    if (i % 2 == 0) {
        continue
    }
    console.log({ i });
}

console.log("==========")
//question 4 
let arr = [1, 2, 3, 4, 5]
const even = arr.filter((number) => number % 2 == 0)
console.log(even)

console.log("==========")
//question 5
const arr1 = [1, 2, 3]
const arr2 = [4, 5, 6]
const arr3 = [...arr1, ...arr2]
console.log(arr3)

console.log("==========")
//question 6
const value = 2

switch (value) {
    case 1:
        console.log('sunday');
        break;

    case 2:
        console.log('monday');
        break;

    case 3:
        console.log('tuesday');
        break;

    case 4:
        console.log('wednesday');
        break;

    case 5:
        console.log('thursday');
        break;

    case 6:
        console.log('friday');
        break;

    case 7:
        console.log('saturday');
        break;
    default:
        break;
}

console.log("==========")
//question 7
const stringsArr = ['a', 'ab', 'abc']
let result = []
stringsArr.map((string) => {
    result.push(string.length);
})
console.log(result)

console.log("==========")
//question 8
function divisibleBy(num) {
    if (num % 3 == 0 && num % 5 == 0)
        return 'divisible by both'
    else
        return 'not divisible by both'
}
console.log(divisibleBy(15))

console.log("==========")
//question 9
// const square = num => num * num
// const square = num => num ** 2
const square = num => Math.pow(num, 2)
console.log(square(5))

console.log("==========")
//question 10
const person = {
    name: 'John',
    age: 25,
}
function destructure(obj) {
    const { name, age } = obj

    return `${name} is ${age} years old`
}
console.log(destructure(person))

console.log("==========")
//question 11
function sum(...args) {
    let sum = 0
    // return args.reduce((a, b) => a + b)
    for (let i = 0; i < args.length; i++) {
        sum += args[i] += 1
    }
    return sum
}
console.log(sum(1, 2, 3, 4, 5))

console.log("==========")
//question 12
function success() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve('success')
        }, 3000)
    })
}
try {
    result = await success()
    console.log(result)
} catch (error) {
    console.log(error);
}
console.log("==========")

//question 13
const input13 = [1, 3, 7, 2, 4]
function largestNumber(arr) {
    // return Math.max(...arr) //using spread operator and Math
    let max = arr[0]
    for (let i = 1; i < arr.length; i++) {
        if (arr[i] > max) {
            max = arr[i]
        }
    }
    return max
}
console.log(largestNumber(input13))

console.log("==========")
//question 14
const obj = { name: 'John', age: 25 }

function objectKeys(obj) {
    return Object.keys(obj)
}
console.log(objectKeys(obj))

console.log("==========")
//question 15
const string15 = 'The quick brown fox'

function splitString(string) {
    return string.split(' ')
}

console.log(splitString(string15))