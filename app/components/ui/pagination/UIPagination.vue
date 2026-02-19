<script setup lang="ts">
const page = defineModel<number>({ default: 1 });
const { limit = 1, total = 1 } = defineProps<{ limit: number, total: number }>();

const totalPages = computed(() => Math.ceil(total / limit) || 1);

const displayedPages = computed(() => {
  const delta = 1;
  let start = Math.max(1, page.value - delta);
  let end = Math.min(totalPages.value, page.value + delta);

  if (end - start + 1 < 3 && totalPages.value >= 3) {
    if (start === 1) end = 3;
    else if (end === totalPages.value) start = totalPages.value - 2;
  }
  return Array.from({ length: end - start + 1 }, (_, i) => start + i);
});
</script>

<template>
  <div class="ui-pagination">
    <button
        :disabled="page <= 1"
        @click="page--"
    >
      «
    </button>

    <button
        v-for="p in displayedPages" :key="p"
        :class="{ 'active': p === page }"
        @click="page = p"
    >
      {{ p }}
    </button>

    <button
        :disabled="page >= totalPages"
        @click="page++"
    >
      »
    </button>
  </div>
</template>

<style scoped lang="scss">
.ui-pagination {
  display: flex;
  flex-direction: row;
  flex-wrap: wrap;
  gap: 2px;

  button {
    cursor: pointer;
    width: 40px;
    height: 40px;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: var(--r-md);
    background: rgba(var(--secondary), 20%);
    color: rgb(var(--fg));
    border: none;
    transition: background-color .2s;
    font: var(--text-base);

    &.active {
      pointer-events: none;
      background: rgba(var(--primary), 30%);
    }

    &:hover {
      background: rgba(var(--secondary), 30%);
    }

    &:disabled {
      background: rgba(var(--fg), 5%);
    }
  }
}
</style>