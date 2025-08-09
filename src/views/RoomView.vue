
<template>
    <main>
        <div class="vh-100 d-flex justify-content-center align-items-center flex-column">
            <h1>This is room page.</h1>
            <RouterLink to="/roomdetail" type="button" class="btn btn-primary" >Go to room detail page</RouterLink>
            <button class="btn btn-primary mt-3" type="button" @click="ShowA()">Show A</button>
            <button class="btn btn-primary mt-3" type="button" @click="ShowModal()">Show Modal</button>
        </div>
        <ModalShow />
    </main>
</template>
<script setup>
import { RouterLink } from 'vue-router';
import { homeStore } from '@/stores/homeStore';
import ModalShow from '@/components/views/ModalShow.vue';
const useHomeStore = homeStore();


const ShowA = () => {
    alert(useHomeStore.a);
}
const ShowModal = () => {
    useHomeStore.mdl_show.show()
}
</script>