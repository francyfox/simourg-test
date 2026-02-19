import { reactive } from 'vue'

export const useUsersStore = () => defineStore('users', () => {
  const users = ref()
  const query = reactive({
    page: 1,
    limit: 10,
    search: ''
  })

  function getUsers() {
    const response = useFetch('/api/users', {
      method: 'GET',
      query
    })

    const { data } = response
    users.value = data

    return response
  }

  return {
    users,
    query,
    getUsers,
  }
})