<script setup lang="ts">
import AppUserForm, { type UserEdit } from '~/components/user-form/AppUserForm.vue'
import { useUsersStore } from '~/stores/users'

definePageMeta({
  title: 'Edit User',
})

const route = useRoute()
const usersStore = useUsersStore()
const { loading, error } = storeToRefs(usersStore)

const id = ref<number>()
const user = ref<UserEdit>({
  fullName: '',
  email: '',
  status: 'active'
})

useSeoMeta({
  title: () => user.value.fullName
})

async function handleSubmit(v: UserEdit) {
  if (!id.value) return
  await usersStore.updateUser(id.value, v);
  navigateTo('/users')
}

onMounted(async () => {
  const currentUser = await usersStore.getUser(Number(route.params.id));

  if (!currentUser) {
    throw createError('User not found');
  }

  id.value = currentUser.id;

  user.value = {
    fullName: currentUser.fullName,
    email: currentUser.email,
    status: currentUser.status,
  }
})
</script>

<template>
  <AppUserForm
      v-model="user"
      v-bind="{ error, loading, isEdit: true }"
      @submit="handleSubmit"
  />
</template>

<style scoped lang="scss">

</style>