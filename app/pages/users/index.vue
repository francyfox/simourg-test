<script setup lang="ts">
import { useUsersStore } from '~/stores/users'
import AppUserList from '~/components/user-list/AppUserList.vue'

definePageMeta({
  title: 'Users',
})

const usersStore = useUsersStore()
const { users, total, query } = storeToRefs(usersStore)

await usersStore.getUsers();
</script>

<template>
  <AppUserList :data="users" v-bind="{ total, query }" />
</template>

<style scoped>

</style>