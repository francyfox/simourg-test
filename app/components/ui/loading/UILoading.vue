<script setup lang="ts">
// эти компоненты должны быть в /packages/ui или отдельная репа
// их здесь куча, они рождаются из примитивов (атомы/молекулы)
</script>

<template>
  <div class="ui-loading">
    <LucideLoader class="icon" />
    <span>Loading...</span>
  </div>
</template>

<style scoped lang="scss">
.ui-loading {
  display: flex;
  align-items: center;
  gap: 10px;

  .icon {
    animation: spin 2s linear infinite;
  }
}

@keyframes spin {
  from {
    transform: rotate(0deg); /* Starting state */
  }
  to {
    transform: rotate(360deg); /* Ending state (one full turn) */
  }
}
</style>