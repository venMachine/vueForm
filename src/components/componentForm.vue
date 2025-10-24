<template lang="pug">
  .acount-form
    .acount-header
      h2 Учетная запись
      button(@click="addAcount") +
    
    .acount-help
      span ?
      | Для указания нескольких меток используйте разделитель ";"
    
    .acounts-list
      componentItem(
        v-for="acount in acounts"
        :key="acount.id"
        :acount="acount"
        @save="addData"
      )
</template>

<script setup lang="ts">  
import {useStore} from '@/stores/acount'
import componentItem from './componentItem.vue'
import {storeToRefs} from 'pinia'
const store = useStore()
const {acounts} = storeToRefs(store)  

const addAcount = ():void => {
  store.addAcount({
    labels: [],
    type: 'Локальная',
    login: '',
    password: ''
  })
}

const addData = (acount):void =>{
  console.log(acount)

} 

</script>

<style lang="scss">

</style>
