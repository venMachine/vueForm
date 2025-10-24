import { defineStore } from 'pinia'

interface Aсount {
  id?: string
  labels: { text: string }[]
  type: string 
  login: string 
  password: string | null
}

export const useStore = defineStore('acounts', {
  state: () => ({
    acounts: [] as Aсount[]
  }),
  actions: {
    addAcount(acount: Omit<Aсount, 'id'>) {
      this.acounts.push({
        id: Date.now().toString(),
        ...acount
      })
      console.log(this.acounts)

    }
  }
})