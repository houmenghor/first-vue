<template>
    <div class="row gy-4">
        <div class="col-3" v-for="item in 8">
            <div class="card" style="width: 18rem;">
            <img :src="img" class="card-img-top" alt="...">
            <div class="card-body">
                <h5 class="card-title">Card title</h5>
                <p class="card-text">Some quick example text to build on the card title and make up the bulk of the
                    card’s content.</p>
                <a href="#" class="btn btn-primary">Go somewhere</a>
            </div>
        </div>
        </div>
    </div>
</template>
<script setup>
    import img from '../../assets/img/room-1.png';
</script>