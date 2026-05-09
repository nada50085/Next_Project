type User = {
  id: string
  name: string
  email: string
  password: string
}

declare global {
  var __users: User[] | undefined
}

// بيتحفظ في الـ global عشان متتمسحش مع كل reload
const users: User[] = global.__users ?? (global.__users = [
  { id: '1', name: 'Nada', email: 'nada@gmail.com', password: '123456' },
])

export function findUserByEmail(email: string) {
  return users.find((u) => u.email === email) || null
}

export function createUser(name: string, email: string, password: string) {
  const newUser = { id: Date.now().toString(), name, email, password }
  users.push(newUser)
  return newUser
}