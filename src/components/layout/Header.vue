<template>
    <main>
        <nav class="navbar navbar-expand-lg bg-body-tertiary">
            <div class="container-fluid">
                <RouterLink class="navbar-brand" to="/">Navbar</RouterLink>
                <button class="navbar-toggler" type="button" data-bs-toggle="offcanvas" href="#offcanvasExample"
                    role="button" aria-controls="offcanvasExample">
                    <span class="navbar-toggler-icon"></span>
                </button>

                <div class="offcanvas offcanvas-start" tabindex="-1" id="offcanvasExample"
                    aria-labelledby="offcanvasExampleLabel">
                    <div class="offcanvas-header">
                        <h5 class="offcanvas-title" id="offcanvasExampleLabel">Offcanvas</h5>
                        <button type="button" class="btn-close" data-bs-dismiss="offcanvas" aria-label="Close"></button>
                    </div>
                    <div class="offcanvas-body">
                        <ul class="navbar-nav me-auto mb-2 mb-lg-0">
                            <li class="nav-item">
                                <RouterLink class="nav-link" :class="{ 'active': route.name == 'home' }"
                                    aria-current="page" to="/"> <i class="bi me-0 fs-5" :class="route.name =='home' ? 'bi-house-door-fill' : 'bi-house'"></i> ទំព័រដើម</RouterLink>
                            </li>
                            <li class="nav-item">
                                <RouterLink class="nav-link" :class="{ 'active': route.name == 'room' }" to="/room">
                                    <i class="bi me-0 fs-5" :class="route.name == 'room' ? 'bi-hospital-fill' : 'bi-hospital'"></i> បន្ទប់
                                </RouterLink>
                            </li>
                            <li class="nav-item">
                                <RouterLink class="nav-link" :class="{ 'active': route.name == 'about' }" to="/about">
                                   <i class="bi me-0 fs-5" :class="{'bi-person-fill':route.name == 'about', 'bi-person':route.name != 'about'}"></i> អំពីយើង
                                </RouterLink>
                            </li>
                            <li class="nav-item">
                                <RouterLink class="nav-link" :class="{ 'active': route.name == 'contact' }"
                                    to="/contact">
                                   <i class="bi me-0 fs-5" :class="{'bi-telephone-fill':route.name == 'contact', 'bi-telephone':route.name != 'contact'}"></i> ទំនាក់ទំនង</RouterLink>
                            </li>
                        </ul>
                        <form class="d-flex" role="search">
                            <input class="form-control me-2" type="search" placeholder="Search" aria-label="Search" />
                            <button class="btn btn-outline-success" type="submit">Search</button>
                        </form>
                    </div>
                </div>



            </div>
        </nav>
    </main>
</template>
<script setup>
import { useRoute } from 'vue-router';
const route = useRoute();
</script>