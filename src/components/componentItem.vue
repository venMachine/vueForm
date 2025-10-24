<template lang="pug">
    .acount
      .acount-row
        .acount-group
          label 
          input(
            type="text"
            placeholder="XXXX"
            maxlength="50"
          )
        
        .acount-group
          label 
          select(:value="acount.type")
            option(value="Локальная") Локальная
            option(value="LDAP") LDAP
        
        .acount-group
          label 
          input(
            type="text"
            :value="acount.login"
            maxlength="100"
          )
        
        .acount-group(v-if="showPassword")
          label 
          input(
            type="password"
            :value="acount.password"
            maxlength="100"
          )
</template>

<script setup lang="ts">
import {computed, defineProps} from 'vue' 
import type {Aсount} from '@/stores/acount'

interface Props {
  acount: Aсount
}

const props = defineProps<Props>()

const showPassword = computed(() => props.acount.type === 'Локальная')






</script>

<style lang="scss">

</style>
