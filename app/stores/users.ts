import { reactive, ref } from 'vue'
import { defineStore } from 'pinia'
import type { User } from '#server/utils/usersStore'

export const useUsersStore = defineStore('users', () => {
  const route = useRoute()

  const users = ref<User[]>([])
  const loading = ref<boolean>(false)

  const query = reactive({
    page: Number(route.query.page) || 1,
    limit: Number(route.query.limit) || 10,
    search: (route.query.search as string) || ''
  })
  
  const total = ref<number>(0)

  async function getUsers() {
    loading.value = true
    try {
      const response = await $fetch('/api/users', {
        method: 'GET',
        query
      })
      
      const { data, pagination } = response
      users.value = data || []
      total.value = pagination?.total || 0

    } catch (error) {
      users.value = []
      total.value = 0
    } finally {
      loading.value = false
    }
    
    return { users: users.value, total: total.value }
  }

  return {
    users,
    query,
    loading,
    total,
    getUsers,
  }
}, {
  persist: {
    pick: ['users'] // TODO: здесь мы могли настроить кэширование на стороне $fetch, но так проще
  }
})