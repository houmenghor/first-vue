import { defineStore } from "pinia";
export const homeStore = defineStore("views/home", {
    state: () => ({
        mdl_show: null,
        mdl_add: null,
        selected: null,
    }),
    actions:{
        
    }
})