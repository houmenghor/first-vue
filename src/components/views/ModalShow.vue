<template>
    <main>
        <!-- Modal -->
        <div class="modal fade" id="modal" tabindex="-1" data-bs-backdrop="static" data-bs-keyboard="false" aria-labelledby="exampleModalLabel" aria-hidden="true">
            <div class="modal-dialog modal-dialog-centered">
                <div class="modal-content">
                    <div class="modal-header">
                        <h1 class="modal-title fs-5" id="exampleModalLabel">List User</h1>
                    </div>
                    <div class="modal-body">
                        <table>
                            <thead>
                                <tr>
                                    <th>Name</th>
                                    <th>Email</th>
                                    <th>Phone</th>
                                </tr>
                                <tr>
                                    <td>John Doe</td>
                                    <td>johndoe@example.com</td>
                                    <td>123-456-7890</td>
                                </tr>
                                <tr>
                                    <td>Jane Doe</td>
                                    <td>janedoe@example.com</td>
                                    <td>987-654-3210</td>
                                </tr>
                                <tr>
                                    <td>Bob Smith</td>
                                    <td>bobsmith@example.com</td>
                                    <td>555-123-4567</td>
                                </tr>
                            </thead>
                        </table>
                    </div>
                    <div class="modal-footer">
                        <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                        <!-- <button type="button" class="btn btn-primary">Save changes</button> -->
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
    useHomeStore.mdl_show = Modal.getOrCreateInstance(document.getElementById('modal'));
})
</script>