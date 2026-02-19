<script setup lang="ts">
import { UserSchema } from '#server/utils/usersStore'
import { computed } from 'vue'

export type UserEdit = Pick<User, 'fullName' | 'email' | 'status'>

const { error, loading, isEdit } = defineProps<{
  error: string,
  loading: boolean,
  isEdit?: boolean,
}>();

const form = defineModel<UserEdit>({
  default: () => ({
    fullName: '',
    email: '',
    status: 'active' as 'active' | 'blocked'
  })
})

const emit = defineEmits<{
  (e: 'submit', user: { fullName: string; email: string; status: 'active' | 'blocked' }): void
  (e: 'cancel'): void
}>()

const initial = {
  fullName: '',
  email: '',
  status: 'active' as 'active' | 'blocked'
}

const schema = UserSchema.pick({ fullName: true, email: true, status: true })

const isDirty = computed(() => JSON.stringify(form.value) !== JSON.stringify(initial))
const isFieldDirty = (field: keyof typeof form) => form.value[field] !== initial[field];
const validation = computed(() => useValidate(form.value, schema))
const hasErrors = computed(() => !validation.value.success)

const getFieldError = (field: keyof UserEdit) => {
  if (!isDirty.value || !validation.value.error || !isFieldDirty(field)) return ''
  return validation.value.error.issues.find(i => i.path[0] === field)?.message || ''
}

const onSubmit = () => {
  if (!hasErrors.value) {
    emit('submit', form.value)
  }
}
</script>

<template>
<!--  TODO: тут уже сорян, мне надоело для тествого задания делать декомпазицию -->
  <form class="app-user-form" @submit.prevent="onSubmit">
    <div v-if="error" class="app-user-form__error">{{ error }}</div>
    <div class="app-user-form__field">
      <label class="app-user-form__label" for="fullName">FullName</label>
      <input
          id="fullName"
          v-model="form.fullName"
          type="text"
          class="app-user-form__input"
          :class="{ 'app-user-form__input--error': getFieldError('fullName') }"
          placeholder=""
          required
      />
      <span v-if="getFieldError('fullName')" class="app-user-form__error">{{ getFieldError('fullName') }}</span>
    </div>

    <div class="app-user-form__field">
      <label class="app-user-form__label" for="email">Email</label>
      <input
          id="email"
          v-model="form.email"
          type="email"
          class="app-user-form__input"
          :class="{ 'app-user-form__input--error': getFieldError('email') }"
          placeholder=""
          required
      />
      <span v-if="getFieldError('email')" class="app-user-form__error">{{ getFieldError('email') }}</span>
    </div>

    <div class="app-user-form__field">
      <label class="app-user-form__label" for="status">Status</label>
      <select
          id="status"
          v-model="form.status"
          class="app-user-form__select"
          required
      >
        <option value="active">Active</option>
        <option value="blocked">Blocked</option>
      </select>
      <span v-if="getFieldError('status')" class="app-user-form__error">{{ getFieldError('status') }}</span>
    </div>

    <div class="app-user-form__actions">
      <UIButton
          type="submit"
          variant="primary"
          :disabled="hasErrors"
      >
        <template v-if="isEdit">
          Update
        </template>
        <template v-else>
          Create
        </template>
      </UIButton>
      <UILoading v-if="loading" />
    </div>
  </form>
</template>

<style lang="scss" scoped>
.app-user-form {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  max-width: 400px;
  padding: 1rem;
  border: 1px solid #ddd;
  border-radius: 0.5rem;
  background-color: rgba(var(--fg), 10%);
}

.app-user-form__field {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.app-user-form__label {
  font-weight: bold;
  font-size: 0.875rem;
  color: rgb(var(--fg));
}

.app-user-form__input,
.app-user-form__select {
  padding: 0.5rem;
  border: 1px solid #ccc;
  border-radius: 0.25rem;
  font-size: 1rem;
  background: rgba(var(--fg), 10%);
  color: rgb(var(--fg));
  
  option {
    background: rgb(var(--bg));
  }

  &:focus {
    outline: none;
    border-color: #007bff;
    box-shadow: 0 0 0 0.2rem rgba(0, 123, 255, 0.25);
  }

  &--error {
    border-color: #dc3545;
  }
}

.app-user-form__error {
  color: #dc3545;
  font-size: 0.75rem;
  margin-top: 0.25rem;
}

.app-user-form__actions {
  display: flex;
  gap: 0.5rem;
  justify-content: flex-end;
  margin-top: 1rem;
}
</style>