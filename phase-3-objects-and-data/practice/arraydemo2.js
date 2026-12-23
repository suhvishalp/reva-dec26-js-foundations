

const numbers = [10, 20, 30, 45, 4, 1, 43, 2, 4]

// numbers.sort((a, b)=> a - b);

const array = [99, 88]

numbers.splice(0, 0, ...array)

numbers.includes(55)        //false 

const result = numbers.indexOf(88)
console.log('indexOf ', result)
console.log(numbers)