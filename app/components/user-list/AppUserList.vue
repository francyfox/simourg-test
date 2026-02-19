<script setup lang="ts">
import type { UITableQuery } from '~/components/ui/table/ui-table.types'
import AppUserListSearch from '~/components/user-list/AppUserListSearch.vue'
import { headers as H } from '~/components/user-list/user-list.data'

const { data, query, total } = defineProps<{ data: User[], query: UITableQuery, total: number }>();
const headers = computed(() => H)
</script>

<template>
  <div class="user-list">

    <AppUserListSearch />
    <Suspense>
      <UITable v-bind="{ data, headers }" />

      <template #fallback>
        <UILoading />
      </template>
    </Suspense>

    <UIPagination
        v-model="query.page"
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
}
</style>