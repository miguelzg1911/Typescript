<script setup lang="ts">
import { ref, onMounted } from "vue";
import { getAllUsers, logout } from "../auth";
import type { User } from "../auth";

const emit = defineEmits(["logout"]);

const users = ref<User[]>([]);

onMounted(() => {
  users.value = getAllUsers();
});

function handleLogout() {
  logout();
  emit("logout");
}
</script>


<template>
  <div class="container">
    <h2>Usuarios registrados</h2>

    <ul>
      <li v-for="user in users" :key="user.id">
        {{ user.name }} - {{ user.email }}
      </li>
    </ul>

    <button class="logout" @click="handleLogout">
      Cerrar sesión
    </button>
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

ul {
  list-style: none;
  padding: 0;
}

li {
  padding: 8px 0;
  border-bottom: 1px solid #eee;
}

.logout {
  margin-top: 15px;
  background: #e74c3c;
}
</style>