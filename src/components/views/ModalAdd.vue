<template>
    <main>
        <!-- Modal -->
        <div class="modal fade" id="modalAdd" tabindex="-1" data-bs-backdrop="static" data-bs-keyboard="false" aria-labelledby="exampleModalLabel" aria-hidden="true">
            <div class="modal-dialog modal-dialog-centered">
                <div class="modal-content">
                    <div class="modal-header">
                        <h1 class="modal-title fs-5" id="exampleModalLabel">{{ useHomeStore.selected == 1 ? "Add User" : "Update User" }}</h1>
                    </div>
                    <div class="modal-body">
                        <form action="" method="post">
                            <div class="mb-3">
                                <label for="name" class="form-label">Name</label>
                                <input type="text" class="form-control" id="name" name="name" placeholder="Enter name">
                                <div class="invalid-feedback">
                                    Please enter name.
                                </div>
                            </div>
                            <div class="mb-3">
                                <label for="email" class="form-label">Email</label>
                                <input type="email" class="form-control" id="email" name="email" placeholder="Enter email">
                                <div class="invalid-feedback">
                                    Please enter email.
                                </div>
                            </div>
                            <div class="mb-3">
                                <label for="password" class="form-label">phone</label>
                                <input type="number" class="form-control" id="phone" name="phone" placeholder="Enter phone">
                                <div class="invalid-feedback">
                                    Please enter phone.
                                </div>
                            </div>
                        </form>
                    </div>
                    <div class="modal-footer">
                        <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Cancel</button>
                        <button type="button" class="btn btn-primary">{{ useHomeStore.selected == 1 ? "Add" : "Update" }}</button>
                    </div>
                </div>
            </div>
        </div>
    </main>
</template>
<script setup>
    import { homeStore } from '@/stores/homeStore';
    import { Modal } from 'bootstrap';
    import { onMounted } from 'vue';
    const useHomeStore = homeStore();
    
    onMounted(() => {
        useHomeStore.mdl_add = Modal.getOrCreateInstance(document.getElementById('modalAdd'))
    })
</script>