<script setup>
import { onMounted, ref } from 'vue'
import authorsData from '@/assets/json/authors.json'

const apiResponse = ref(null)
const loading = ref(false)
const error = ref(null)

const getApiData = async () => {
  loading.value = true
  error.value = null
  try {
    apiResponse.value = {
      success: true,
      data: authorsData,
      timestamp: new Date().toISOString()
    }
  } catch (err) {
    error.value = `Error loading books data: ${err.message}`
  } finally {
    loading.value = false
  }
}

onMounted(getApiData)
</script>

<template>
  <section class="api-page">
    <p class="eyebrow">FIT5032 local API service</p>
    <h1>GetAllBookAPI</h1>
    <p class="intro">All authors and their famous works in JSON format.</p>
    <p v-if="loading">Loading API response...</p>
    <p v-else-if="error" class="error">{{ error }}</p>
    <pre v-else-if="apiResponse" class="api-response">{{ JSON.stringify(apiResponse, null, 2) }}</pre>
  </section>
</template>

<style scoped>
.api-page { max-width: 920px; margin: 0 auto; padding: 24px 16px 48px; }
.eyebrow { margin: 0 0 8px; color: #1769aa; font-size: .82rem; font-weight: 700; letter-spacing: .08em; text-transform: uppercase; }
h1 { margin: 0; color: #1d2c3d; font-size: 2.25rem; }
.intro { color: #5b6775; margin: 8px 0 24px; }
.api-response { overflow-x: auto; margin: 0; padding: 24px; border-radius: 8px; background: #162333; color: #d7e6f7; font: .95rem/1.55 'Cascadia Code', Consolas, monospace; white-space: pre-wrap; }
.error { color: #b42318; }
</style>
