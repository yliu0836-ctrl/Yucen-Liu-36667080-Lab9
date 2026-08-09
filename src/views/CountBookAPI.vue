<script setup>
import axios from 'axios'
import { ref } from 'vue'

const apiResponse = ref(null)
const loading = ref(false)
const error = ref('')
const requestUrl = import.meta.env.VITE_COUNT_BOOKS_URL || 'https://us-central1-lab7-yucen-liu.cloudfunctions.net/countBooks'

const getBookCount = async () => {
  loading.value = true
  error.value = ''
  try {
    const response = await axios.get(requestUrl)
    apiResponse.value = response.data
  } catch (err) {
    error.value = err.response?.data?.error || err.message
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <section class="api-page">
    <p class="eyebrow">FIT5032 local API service</p>
    <h1>Count Book API</h1>
    <p class="intro">The cloud function reads the books collection and returns the total.</p>
    <button type="button" @click="getBookCount" :disabled="loading">
      {{ loading ? 'Loading...' : 'Get Book Count' }}
    </button>
    <p v-if="error" class="error">{{ error }}</p>
    <div v-else-if="apiResponse" class="result-card">
      <strong>{{ apiResponse.count }}</strong>
      <span>books in Firestore</span>
    </div>
    <pre v-if="apiResponse" class="api-response">{{ JSON.stringify(apiResponse, null, 2) }}</pre>
  </section>
</template>

<style scoped>
.api-page { max-width: 920px; margin: 0 auto; padding: 24px 16px 48px; }
.eyebrow { margin: 0 0 8px; color: #1769aa; font-size: .82rem; font-weight: 700; letter-spacing: .08em; text-transform: uppercase; }
h1 { margin: 0; color: #1d2c3d; font-size: 2.25rem; }
.intro { color: #5b6775; margin: 8px 0 24px; }
button { border: 0; border-radius: 4px; padding: 10px 16px; background: #1769aa; color: white; cursor: pointer; font-size: 1rem; }
button:disabled { opacity: .65; cursor: wait; }
.result-card { display: flex; align-items: baseline; gap: 10px; margin: 22px 0 14px; padding: 18px 22px; border-left: 5px solid #1769aa; background: #eef6fc; color: #1d2c3d; }
.result-card strong { font-size: 2.4rem; }
.result-card span { color: #5b6775; }
.api-response { overflow-x: auto; margin: 0; padding: 24px; border-radius: 8px; background: #162333; color: #d7e6f7; font: .95rem/1.55 'Cascadia Code', Consolas, monospace; white-space: pre-wrap; }
.error { color: #b42318; }
</style>
