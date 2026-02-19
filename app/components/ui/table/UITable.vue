<script setup lang="ts">
const { data, headers } = defineProps<{ data: User[], headers: { id: string, label: string }[] }>();
function getBodyRowLabel(user: User, id: keyof User | unknown) {
  if (typeof id !== 'string' || !user.hasOwnProperty(id)) return '';
  return user[id as keyof User] || '';
}
</script>

<template>
  <div class="ui-table">
    <div class="ui-table__header ui-table--row">
      <div v-for="i in headers"
           :key="i.id"
           class="ui-table__item ellipsis"
      >
        {{ i.label }}
      </div>
    </div>
    <div class="ui-table__body">
      <div v-for="user in data" class="ui-table__body-item ui-table--row">
        <div v-for="i in headers" class="ellipsis">
          {{ getBodyRowLabel(user, i.id) }}
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.ui-table {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  border-radius: var(--r-md);
  background: rgba(var(--fg), 5%);
  overflow: hidden;
  line-height: 22px;

  &--row {
    display: grid;
    padding: 5px 10px;
    grid-template-columns: repeat(5, 1fr); //TODO: был бы реальный компонент это строка улетела бы в :style
    gap: 1rem;
  }

  &__header {
    background: rgba(var(--primary), 20%);
    border-radius: var(--r-md);
  }

  &__body {
    display: flex;
    flex-direction: column;
    gap: 5px;

    &-item {
      background: rgba(var(--fg), 5%);

      &:nth-child(2n) {
        background: rgba(var(--primary), 5%);
      }

      &:hover {
        background: rgba(var(--fg), 10%);
      }
    }
  }

  .ellipsis {
    text-overflow: ellipsis;
    overflow: hidden;
  }
}
</style>