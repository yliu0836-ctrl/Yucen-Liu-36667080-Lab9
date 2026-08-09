<template>
  <div class="container mt-5">
    <div class="row">
      <div class="col-md-6 offset-md-3">
        <h1 class="text-center">🔑 Login</h1>
        <p class="text-center">Please log in to access the members area.</p>

        <div class="mb-3">
          <label for="username" class="form-label">Username</label>
          <input type="text" class="form-control" id="username" v-model="username" />
        </div>

        <div class="mb-3">
          <label for="password" class="form-label">Password</label>
          <input type="password" class="form-control" id="password" v-model="password" />
        </div>

        <div class="text-center">
          <button class="btn btn-primary" @click="handleLogin">Log in</button>
        </div>

        <div v-if="error" class="text-danger text-center mt-3">{{ error }}</div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { login } from '../auth'

const username = ref('')
const password = ref('')
const error = ref(null)
const router = useRouter()

const handleLogin = () => {
  if (login(username.value, password.value)) {
    error.value = null
    router.push('/about')
  } else {
    error.value = 'Invalid username or password.'
  }
}
</script>