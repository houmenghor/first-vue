
<template>
  <main class="container">
    <div class="vh-100 d-flex justify-content-center align-items-center flex-column">
      <h1>This is home page.</h1>
      <div class="d-flex justify-content-center gap-2">
        <button class="btn btn-primary" type="button" @click="showUser()">Show User</button>
        <button class="btn btn-primary" type="button" @click="showAdd()">Add User</button>
        <button class="btn btn-danger" type="button" @click="showModal()">Delete User</button>
        <button class="btn btn-warning" type="button" @click="showUpdate()">Update User</button>
      </div>
    
    </div>
    <ModalShow />
    <ModalAdd />
  </main>
</template>
<script setup>
import { homeStore } from '@/stores/homeStore';
import ModalShow from '@/components/views/ModalShow.vue';
import ModalAdd from '@/components/views/ModalAdd.vue';
const useHomeStore = homeStore();

const showUser = () => {
    useHomeStore.mdl_show.show();
}
const showAdd = () => {
    useHomeStore.mdl_add.show(),
    useHomeStore.selected = 1;
}
const showUpdate = () => {
    useHomeStore.mdl_add.show(),
    useHomeStore.selected = 2;
}
</script>
