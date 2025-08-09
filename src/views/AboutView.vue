<template>
    <main>
        <div class="vh-100 d-flex justify-content-center align-items-center">
            <h1>This is about page.</h1>
            <button class="btn btn-primary mt-3" type="button" @click="showModal()">Show Modal</button>
        </div>
        <ModalShow />
    </main>
</template>
<script setup>
import { homeStore } from '@/stores/homeStore';
import ModalShow from '@/components/views/ModalShow.vue';
const useHomeStore = homeStore();
const showModal = () => {
    useHomeStore.mdl_show.show();
}
</script>