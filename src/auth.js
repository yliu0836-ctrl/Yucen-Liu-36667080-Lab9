import { ref } from 'vue'

// Hardcoded credentials for this exercise
const VALID_USERNAME = 'Yucen Liu'
const VALID_PASSWORD = 'Ab12345!'

// Shared authentication state
export const isAuthenticated = ref(false)

export const login = (username, password) => {
  if (username === VALID_USERNAME && password === VALID_PASSWORD) {
    isAuthenticated.value = true
    return true
  }
  return false
}

export const logout = () => {
  isAuthenticated.value = false
}