<script setup lang="ts">
import { ref } from "vue";
import LoginView from "./views/LoginView.vue";
import RegisterView from "./views/RegisterView.vue";
import UserListView from "./views/UserListView.vue";

// estado que controla la vista
const isLogged = ref(
  !!localStorage.getItem("userGuardado")
);

// función para cambiar de vista
function goToUsers() {
  isLogged.value = true;
}

function goToAuth() {
  isLogged.value = false;
}
</script>

<template>
  <div>
    <!-- LOGIN / REGISTER -->
    <template v-if="!isLogged">
      <LoginView @login-success="goToUsers" />
      <RegisterView />
    </template>

    <!-- USUARIOS -->
    <UserListView
      v-else
      @logout="goToAuth"
    />
  </div>
</template>

<style scoped>
.auth-container {
  background: #ffffff;
  padding: 2rem;
  width: 360px;
  border-radius: 12px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.15);
}

.divider {
  height: 1px;
  background: #e5e7eb;
  margin: 1.5rem 0;
}
</style>
