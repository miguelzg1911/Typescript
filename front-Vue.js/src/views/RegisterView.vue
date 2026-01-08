<script setup lang="ts">
import { ref } from "vue";
import { register } from "../auth";

const name = ref("");
const email = ref("");

function handleRegister() {
  try {
    register(name.value, email.value);
    alert("Usuario registrado correctamente");
  } catch (error) {
    alert((error as Error).message);
  }
}
</script>

<template>
  <div class="container">
    <h2>Registro</h2>

    <input v-model="name" placeholder="Nombre" />
    <input v-model="email" placeholder="Email" />

    <button @click="handleRegister">Registrar</button>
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