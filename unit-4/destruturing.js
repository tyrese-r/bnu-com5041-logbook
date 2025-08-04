const user = {
  id: 42,
  profile: {
    name: "Tyrese",
    contact: {
      email: "tyrese@example.com",
      phone: null
    }
  },
  settings: {
    theme: "dark"
  }
};


function printUserInfo({ id, profile: {name, contact: {email: userEmail}}, settings: {theme = "light"} = {}}) {
    console.log(`User #${id} is ${name}, can be reached at ${userEmail}, and prefers the ${theme ?? "light"} theme.`)
}

printUserInfo(user)
