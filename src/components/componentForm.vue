<template lang="pug">
  .acount-form
    .acount-header
      h2 Учетная запись
      button(@click="addAcount") +
    
    .acount-help
      span ?
      | Для указания нескольких меток используйте разделитель ";"
    .acount-columns
          .column Метка
          .column Тип записи
          .column Логин
          .column Пароль
          .column Действия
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
.acount-columns {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr 1fr auto;
  gap: 12px;
  padding: 12px 16px;
  border-radius: 8px;
  margin-bottom: 8px;
  font-weight: 600;
  font-size: 14px;
}
.acount-help span {
  display: inline-block;
  width: 16px;
  height: 16px;
  border: 1px solid #000;
  border-radius: 50%;
}
.acount-help {
  background: rgba(66,170,255, 0.2);
  padding: 10px 0 10px 0;
}

.acount-header {
  display: flex;
  justify-content: start;
  align-items: center;
  margin-bottom: 20px;
}

.acount-header h2 {
  margin: 0;
  font-size: 24px;
}
.acount-header button {
  margin-left: 5px;
}

</style>
