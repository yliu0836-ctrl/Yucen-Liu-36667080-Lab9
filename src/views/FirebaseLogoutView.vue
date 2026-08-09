<template>
    <h1>Logout</h1>
    <p>Click the button below to log out from Firebase.</p>
    <p><button @click="logout">Logout from Firebase</button></p>
</template>

<script setup>
import { getAuth, signOut } from "firebase/auth"
import { useRouter } from "vue-router"

const auth = getAuth()
const router = useRouter()

const logout = () => {
    signOut(auth).then(() => {
        console.log("Firebase Logout Successful!")
        console.log("Current user:", auth.currentUser) // 登出后应为 null
        router.push("/FireLogin")
    }).catch((error) => {
        console.log(error.code)
    })
}
</script>