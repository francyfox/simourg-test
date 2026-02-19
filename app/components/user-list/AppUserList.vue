<script setup lang="ts">
import UIButton from '~/components/ui/button/UIButton.vue'
import type { UITableQuery } from '~/components/ui/table/ui-table.types'
import AppUserListSearch from '~/components/user-list/AppUserListSearch.vue'
import { headers as H } from '~/components/user-list/user-list.data'

const { data, query, total } = defineProps<{ data: User[], query: UITableQuery, total: number }>();
const headers = computed(() => H)
</script>

<template>
  <div class="user-list">

    <div class="user-list__actions">
      <AppUserListSearch v-model="query.search" />

      <UIButton
          type="button"
          variant="primary"
          @click="navigateTo({ name: 'users-new' })"
      >
        Add User
      </UIButton>
    </div>

    <Suspense>
      <UITable v-bind="{ data, headers }" />

      <template #fallback>
        <UILoading />
      </template>
    </Suspense>

    <UIPagination
        v-model="query.page"
        @update:model-value=""
        :limit="query.limit"
        :total="total"
    />
  </div>
</template>

<style scoped lang="scss">
.user-list {
  display: flex;
  flex-direction: column;
  gap: 20px;

  &__actions {
    display: flex;
    gap: 20px;
  }
}
</style>