<script setup lang="ts">
import UIButton from '~/components/ui/button/UIButton.vue'

const search = defineModel<string>('')

// TODO: здесь можно сделать инпут c кучей пропсов в packages/ui
</script>

<template>
  <div class="ul-search">
    <LucideSearch class="ul-search__icon" />

    <input
      v-model.trim="search"
      placeholder="Search"
      class="ul-search__input"
    />
  </div>
</template>

<style scoped lang="scss">
.ul-search {
  padding: 2px;
  position: relative;
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
  max-width: 300px;
  height: 30px;
  background: rgba(var(--secondary), 20%);
  border-radius: var(--r-md);
  overflow: hidden;
  
  &:has(input:focus) {
    outline: 1px solid rgb(var(--accent));
  }

  &__icon {
    color: rgb(var(--fg));
  }

  &__input {
    top: 0;
    left: 0;
    position: absolute;
    width: 100%;
    height: 100%;
    padding: 0 20px 0 28px;
    background: transparent;
    border: none;
    color: rgb(var(--fg));
    box-sizing: border-box;
    font-size: var(--text-base);
  }
}
</style>