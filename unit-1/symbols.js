console.log(Symbol("a") === Symbol("a")) // Symbols are unique even if they have the same description


const secret = Symbol("id")
const user = {
    name: "Tyrese",
    [secret]: "1234b"
}

console.log(user[secret]) // 1234b

console.log(Object.keys(user)) // It is a hidden key
