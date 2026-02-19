import { ref } from 'vue'
import { defineStore } from 'pinia'
import type { User } from '#server/utils/usersStore'

export const useUsersStore = defineStore('users', () => {
  const users = ref<User[]>([])
  const loading = ref<boolean>(false)
  const query = ref({
    page: 1,
    limit: 10,
    search: ''
  })
  const total = ref<number>(0)

  async function getUsers() {
    loading.value = true
    const response = await $fetch('/api/users', {
      method: 'GET',
      query: query.value
    })

    const { data } = response;
    users.value = data;
    total.value = response.pagination.total;

    loading.value = false

    return response
  }

  return {
    users,
    query,
    loading,
    total,
    getUsers,
  }
})