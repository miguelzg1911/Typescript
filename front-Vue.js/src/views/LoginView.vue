<script setup lang="ts">
import { ref } from "vue";
import { login } from "../auth";

const emit = defineEmits(["login-success"]);

const name = ref("");
const email = ref("");

function handleLogin() {
  try {
    login(name.value, email.value);
    emit("login-success");
  } catch (error) {
    alert((error as Error).message);
  }
}
</script>

<template>
  <div class="container">
    <h2>Login</h2>

    <input v-model="name" placeholder="Nombre" />
    <input v-model="email" placeholder="Email" />

    <button @click="handleLogin">Ingresar</button>
  </div>
</template>

<style scoped>
.container {
  max-width: 400px;
  margin: 40px auto;
  background: white;
  padding: 20px;
  border-radius: 12px;
  box-shadow: 0 10px 25px rgba(0,0,0,.08);
}

h2 {
  text-align: center;
  margin-bottom: 15px;
}
</style>