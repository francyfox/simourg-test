<script setup lang="ts">
const route = useRoute();

const navbar = [
  {
    id: useId(),
    name: 'Users',
    linkAttrs: {
      to: '/users'
    }
  }
]
</script>

<template>
 <div class="app">
   <header>
     <div class="container">
       <nav v-for="i in navbar" :key="i.id">
         <NuxtLink v-bind="i.linkAttrs">
           {{ i.name }}
         </NuxtLink>
       </nav>
     </div>
   </header>
   <main>
     <div class="container">
       <div class="main-slot">
         <h1 class="main-slot__name">{{ route.meta.title }}</h1>
       </div>

     </div>
   </main>
   <footer>
     <div class="container">
       Github <a href="https://github.com/francyfox">link</a>
     </div>
   </footer>
 </div>
</template>

<style scoped lang="scss">
main {
  height: 100%;
}
.main-slot {
  display: flex;
  flex-direction: column;
  gap: 20px;

  &__name {
    font-size: var(--text-2xl);
  }
}
</style>