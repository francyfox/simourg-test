import { reactive, ref } from 'vue'
import { defineStore } from 'pinia'
import type { User } from '#server/utils/usersStore'
import type { UserEdit } from '~/components/user-form/AppUserForm.vue'

export const useUsersStore = defineStore('users', () => {
  const route = useRoute()

  const users = ref<User[]>([])
  const loading = ref<boolean>(false)
  const error = ref<string>('')

  const query = reactive({
    page: Number(route.query.page) || 1,
    limit: Number(route.query.limit) || 10,
    search: (route.query.search as string) || ''
  })
  
  const total = ref<number>(0)

  async function getUser(id: number) {
    return users.value.find(i => i.id === id) // здесь по идее должен быть бэк, я сократил
  }

  async function postUser(user: UserEdit) {
    loading.value = true

    try {
      await $fetch('/api/users', {
        method: 'POST',
        body: user
      })
    } catch (e) {
      error.value = (e as any).statusMessage
    } finally {
      loading.value = false
    }

    return
  }

  async function updateUser(id: number, user: UserEdit) {
    loading.value = true

    try {
      await $fetch(`/api/users/${id.toString()}`, {
        method: 'PATCH',
        body: user
      })
    } catch (e) {
      error.value = (e as any).statusMessage
    } finally {
      loading.value = false
    }

    return
  }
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

    } catch (e) {
      error.value = (e as any).statusMessage // или мы прописываем появление тоста в globalFetch через composable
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
    error,
    getUsers,
    getUser,
    postUser,
    updateUser,
  }
}, {
  persist: {
    pick: ['users'] // TODO: здесь мы могли настроить кэширование на стороне $fetch, но так проще
  }
})