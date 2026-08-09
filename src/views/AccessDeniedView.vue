<template>
  <div class="container mt-5">
    <div class="row">
      <div class="col-md-8 offset-md-2 text-center">
        <h1 class="text-danger">⛔ Access Denied</h1>
        <p>You must be logged in to view that page.</p>
        <router-link to="/login" class="btn btn-primary">Go to Login</router-link>
      </div>
    </div>
  </div>
</template>

<script setup>
// No script needed
</script>