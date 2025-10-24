<template lang="pug">
    .acount
      .acount-row
        .acount-group
          label 
          input(
            type="text"
            placeholder="XXXX"
            maxlength="50"
            v-model='labels'
            @blur='saveForm'
            :class='{error: errors.labels}'
          )
        
        .acount-group
          label 
          select(
          v-model='type'
          )
            option(value="Локальная") Локальная
            option(value="LDAP") LDAP
        
        .acount-group
          label 
          input(
            type="text" 
            maxlength="100"
            v-model='login'
            @blur='saveForm'
            :class='{error: errors.login}'
          )
        
        .acount-group(v-if="showPassword")
          label 
          input(
            type="password"
            maxlength="100"
            v-model='password'
            @blur='saveForm'
            :class='{error: errors.password}'
          )
</template>

<script setup lang="ts">
import {computed, defineProps,defineEmits, ref, reactive,watch} from 'vue' 
import type {Aсount} from '@/stores/acount'

interface Props {
  acount: Aсount
}

const props = defineProps<Props>()

const emit = defineEmits<{
 save: [acount: Aсount]
}>()

const  labels = ref<string>(props.acount.labels.map(item=>item.text).join(';'))
const  type = ref<'LDAP' | 'Локальная'>(props.acount.type)
const  login = ref<string>(props.acount.login)
const  password = ref<string>(props.acount.password || '')

const showPassword = computed<boolean>(() => type.value === 'Локальная')

const errors = reactive({
  labels: '',
  type: '',
  login: '',
  password: ''
})

const validete = (): boolean =>{

  Object.keys(errors).forEach(key => {
    errors[key] = ''
  })
  errors.login = !login.value.trim() ? 'Логин обязателен'
   : login.value.trim().length > 100 ? 'Максимум 100 символов' : ''    
  if(showPassword.value) {
    errors.password = !password.value.trim() ? 'Пароль обязателен' : password.value.trim().length > 100 ? 'Максимум 100 символов' : ''
  } 
  console.log(errors)
  return !Object.values(errors).some(err=> err !== '')
}

const saveForm = (): void =>{

  if(validete()) {
    const labelsArray = labels.value.split(';').filter(item=>item.trim()).map(text=>({text: text.trim()}))
    emit('save', {
      ...props.acount,
       labels:labelsArray,
      type: type.value,
       login: login.value,
      password: showPassword.value ? password.value : null

    })
  }

}

watch(()=>props.acount,(newAcount)=>{
   labels.value = newAcount.labels.map(item =>item.text).join(';')
   type.value = newAcount.type
   login.value = newAcount.login
   password.value= newAcount.value ||  ''

},{deep:true})




  









</script>

<style lang="scss">
input.error {
  border-color: Red;
}
</style>
