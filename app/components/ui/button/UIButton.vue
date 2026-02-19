<script setup lang="ts">
const { type, disabled } = defineProps<{
  type: 'button' | 'submit'
  variant: 'primary' | 'secondary'
  disabled?: boolean
}>()
</script>

<template>
  <button
      v-bind="{ type, disabled }"
      class="ui-button"
      :class="variant"
  >
    <slot />
  </button>
</template>

<style scoped lang="scss">
.ui-button {
  cursor: pointer;
  padding: 0 10px;
  display: flex;
  justify-content: center;
  align-items: center;
  color: rgb(var(--bg));
  font-size: var(--text-base);
  border: none;
  border-radius: var(--r-md);
  transition: background .1s;
  min-height: 34px;

  &.primary {
    background: rgb(var(--primary));

    &:hover {
      background: rgba(var(--primary), 50%);
    }
  }

  &.secondary {
    background: rgb(var(--secondary));

    &:hover {
      background: rgba(var(--secondary), 50%);
    }
  }

  &:disabled {
    opacity: 0.5;
    pointer-events: none;
  }
}
</style>