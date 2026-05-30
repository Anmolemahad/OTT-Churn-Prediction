
export const loginUser = (email: string, password: string) => {
  if (email === "admin@gmail.com" && password === "1234") {
    localStorage.setItem("loggedIn", "true")
    return true
  }
  return false
}

export const logoutUser = () => {
  localStorage.removeItem("loggedIn")
}

export const isLoggedIn = () => {
  return localStorage.getItem("loggedIn") === "true"
}