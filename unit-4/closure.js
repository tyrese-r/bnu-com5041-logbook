function createGreeter(name) {

    return function () {
        return name;
    }
}

const greetAlice = createGreeter("Alice")
const greetBob = createGreeter("Bob")

console.log(greetAlice()) // Alice
console.log(greetBob()) // Bob
console.log(greetAlice()) // Alice
