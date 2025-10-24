<template lang="pug">
    .acount
      .acount-row
        .acount-group 
          input(
            type="text"
            placeholder="XXXX"
            maxlength="50"
            v-model='labels'
            @blur='saveForm'
            autocomplete="off"
          )
        
        .acount-group 
          select(
          v-model='type'
          @change="onChange"
          )
            option(value="Локальная") Локальная
            option(value="LDAP") LDAP
        
        .acount-group(:class="{ 'acount-grouptwo' : !showPassword }")
          input(
            type="text" 
            maxlength="100"
            v-model='login'
            @blur='saveForm'
            placeholder="Введите логин"
            :class='{error: errors.login}'
            autocomplete="username"
            suggested="username" 
          )
        
        .acount-group.password-group(v-if="showPassword")
          .password-wrapper 
            input(
              :type="showText ? 'text' : 'password'"
              maxlength="100"
              v-model='password'
              @blur='saveForm'
              placeholder="Введите пароль"
              :class='{error: errors.password}'
              autocomplete="current-password" 

            )
            .password-toggle(@click="showText = !showText")
                  img(
                      v-if="showText" 
                      src="/icons/eye.svg" 
                      alt="Скрыть пароль"
                      width="20" 
                      height="20"
                      )
                  img(
                      v-else 
                      src="/icons/eye-crossed.svg" 
                      alt="Показать пароль"
                      width="20" 
                      height="20"
                    )    
        .acount-group
          .acount-group_button(@click="$emit('delete',acount.id)") X
</template>

<script setup lang="ts">
import {computed, defineProps,defineEmits, ref, reactive,watch} from 'vue' 
import type {Aсount, Label } from '@/stores/acount'
interface Props {
  acount: Aсount
}

const props = defineProps<Props>()

const emit = defineEmits<{
 save: [acount: Aсount]
 delete: [id: string]
}>()

const  labels = ref<string>(props.acount.labels.map((item: Label)=>item.text).join(';'))
const  type = ref<'LDAP' | 'Локальная'>(props.acount.type as 'LDAP' | 'Локальная')
const  login = ref<string>(props.acount.login)
const  password = ref<string>(props.acount.password || '')
const showText =  ref<boolean>(false)
const showPassword = computed<boolean>(() => type.value === 'Локальная')

const errors = reactive({
  login: '',
  password: ''
})

const validete = (): boolean =>{

  Object.keys(errors).forEach(key => {
    errors[key as keyof typeof errors] = ''
  })
  errors.login = !login.value.trim() ? 'Логин обязателен'
   : login.value.trim().length > 100 ? 'Максимум 100 символов' : ''    
  if(showPassword.value) {
    errors.password = !password.value.trim() ? 'Пароль обязателен' : password.value.trim().length > 100 ? 'Максимум 100 символов' : ''
  } 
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

const onChange = (): void => {
  if (type.value === 'LDAP') {
    password.value = ''
  }
  saveForm()
}


watch(()=>props.acount,(newAcount)=>{
   labels.value = newAcount.labels.map(item =>item.text).join(';')
   type.value = newAcount.type as 'LDAP' | 'Локальная'
   login.value = newAcount.login
   password.value= newAcount.password ||  ''

},{deep:true})


</script>

<style lang="scss">


.acount {
  padding: 16px;
}

.acount-row {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr 1fr auto;
  gap: 12px;
  align-items: start;
}

.acount-group {
  display: flex;
  flex-direction: column;
}

.acount-grouptwo{
   grid-column: span 2; 
}

input, select {
  border: 1px solid #ddd;
  border-radius: 4px;
  padding: 8px;
  width: 100%;
  box-sizing: border-box;
}

input.error {
  border-color: Red;
}

.password-wrapper {
  position: relative;
  display: flex;
  align-items: center;
}

.password-toggle {
  position: absolute;
  right: 8px;
  cursor: pointer;
  padding: 4px;
  border-radius: 4px;
}

.password-wrapper input {
  padding-right: 40px;
}

.acount-group_button{
  width: 30px;
  height: 30px;
  line-height: 30px;
  text-align: center;
  border-radius: 10px;
  border: 1px solid #000;
  box-shadow: 0 3px 6px 0 rgba(0, 0, 0, 0.5);
  cursor: pointer;
  user-select: none;
  &:active{
    box-shadow: inset 0 3px 6px 0 rgba(0, 0, 0, 0.5);
  } 
}



</style>
