// Shared in-memory user store for demo purposes
// In production, this would be replaced with a proper database

class UserStore {
  constructor() {
    this.users = new Map()
  }

  addUser(email, userData) {
    this.users.set(email.toLowerCase().trim(), userData)
  }

  getUser(email) {
    return this.users.get(email.toLowerCase().trim())
  }

  userExists(email) {
    return this.users.has(email.toLowerCase().trim())
  }

  getAllUsers() {
    return Array.from(this.users.values())
  }
}

// Create singleton instance
const userStore = new UserStore()

export default userStore