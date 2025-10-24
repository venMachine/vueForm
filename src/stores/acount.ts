import { defineStore } from 'pinia'

export interface Label {
  text: string
}

export interface Aсount {
  id?: string
  labels: Label[]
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
    

    },

    updateAcount(acount:Aсount){
      const index = this.acounts.findIndex(item=> item.id === acount.id)
      if(index !== -1) {this.acounts[index] = acount}

      console.log(this.acounts)
    },

    deletAcount(id:string){
       this.acounts = this.acounts.filter(item => item.id !== id)
       console.log(this.acounts)
    }



  }
})