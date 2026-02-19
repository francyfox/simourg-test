<script setup lang="ts">
import { watchDebounced } from '@vueuse/core'
import { useUsersStore } from '~/stores/users'
import AppUserList from '~/components/user-list/AppUserList.vue'

definePageMeta({
  title: 'Users',
})

const usersStore = useUsersStore()
const { users, total, query, error } = storeToRefs(usersStore)


watchDebounced(query, async (v) => {
  navigateTo({ query: v }, { replace: true })
  await usersStore.getUsers();
}, {
  deep: true,
  debounce: 500
})

onMounted(async () => {
  await usersStore.getUsers();
})
</script>

<template>
  <AppUserList
      :data="users"
      v-bind="{ total, query, error }"
  />
</template>

<style scoped>

</style>