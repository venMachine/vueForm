<template lang="pug">
  form.acount-form(@submit.prevent) 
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
        @delete = 'deleteAcount'
      )
</template>

<script setup lang="ts">  
import {useStore} from '@/stores/acount'
import componentItem from './componentItem.vue'
import {storeToRefs} from 'pinia'
import type {Aсount} from '@/stores/acount'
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

const addData = (acount:Aсount):void =>{
  store.updateAcount(acount)
} 

const deleteAcount =  (id: string):void =>{

  console.log(id)
   store.deletAcount(id)
}


</script>

<style lang="scss" scoped>


</style>
