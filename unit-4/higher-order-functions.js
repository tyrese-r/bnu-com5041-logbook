const numbers = [1,2,3,4,5]

console.log(numbers.map((a) => a*2))


// even
console.log(numbers.filter(a => a%2 === 0))

// sum
console.log(numbers.reduce((previous, current) => current + previous))

// is every number greater than 0?
console.log(numbers.every(a => a > 0))

// is some number greater than 3?
console.log(numbers.some(a => a == 3))

