<script setup lang="ts">

import type { UITableHeader } from '~/components/ui/table/ui-table.types'

const { data, headers, error } = defineProps<{ data: User[], headers: UITableHeader[], error: string }>();
function getBodyRowLabel(user: User, header: UITableHeader) {
  const { id, format } = header;
  if (!user.hasOwnProperty(id)) return '';

  const label = user[id as keyof User] || '';
  if (format) return format(label.toString())
  // если бы это был tanstack table здесь был бы h() render
  return user[id as keyof User] || '';
}
</script>

<template>
  <div class="ui-table">
    <div class="ui-table-wrapper">
      <div class="ui-table__header ui-table--row">
        <div v-for="i in headers"
             :key="i.id"
             class="ui-table__item ellipsis"
        >
          {{ i.label }}
        </div>
      </div>
      <div class="ui-table__body">
        <div v-if="data.length === 0" class="ui-table__body-item no-results">
          <template v-if="error">
            {{ error }}
          </template>
          <template v-else>
            No results found
          </template>
        </div>
        <div v-for="user in data" class="ui-table__body-item ui-table--row">
          <div v-for="i in headers" class="ellipsis">
            <UIButton
                v-if="i.edit"
                type="button"
                variant="primary"
                @click="navigateTo(`/users/${String(user.id)}/edit`)"
            >
              <LucideEdit />
            </UIButton>
            <template v-else>
              {{ getBodyRowLabel(user, i) }}
            </template>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.ui-table {
  border-radius: var(--r-md);
  background: rgba(var(--fg), 5%);
  overflow: hidden;
  line-height: 22px;

  @media screen and (max-width: 1440px) {
    overflow-x: scroll;
    scrollbar-width: thin;
    scrollbar-color: #333 #f5f5f5;
  }

  &-wrapper {
    width: 1440px;
    display: flex;
    flex-direction: column;
    gap: 1rem;
  }

  &--row {
    display: grid;
    padding: 5px 10px;
    grid-template-columns: 80px repeat(4, 1fr) 80px; //TODO: был бы реальный компонент это строка улетела бы в :style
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

      button svg {
        width: 18px;
        height: 18px;
      }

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
    white-space: nowrap;
    overflow: hidden;
  }

  .no-results {
    padding: 10px;
  }
}
</style>