<script setup lang="ts">
import AppUserForm, { type UserEdit } from '~/components/user-form/AppUserForm.vue'
import { useUsersStore } from '~/stores/users'

definePageMeta({
  title: "Create a new account",
})

const usersStore = useUsersStore()
const { loading, error } = storeToRefs(usersStore)

const user = ref<UserEdit>({
  fullName: '',
  email: '',
  status: 'active'
})

async function handleSubmit(v: UserEdit) {
  await usersStore.postUser(v);
  navigateTo('/users')
}

</script>

<template>
  <AppUserForm
      v-model="user"
      v-bind="{ error, loading }"
      @submit="handleSubmit"
  />
</template>

<style scoped lang="scss">

</style>