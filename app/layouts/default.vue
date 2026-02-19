<script setup lang="ts">
const route = useRoute();

const navbar = [
  {
    id: useId(),
    name: 'Home',
    linkAttrs: {
      to: '/'
    }
  },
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
       <nav class="navbar">
         <NuxtLink v-for="i in navbar" :key="i.id"
                   v-bind="i.linkAttrs"
                   class="navbar__item"
                   active-class="active"
         >
           {{ i.name }}
         </NuxtLink>
       </nav>
     </div>
   </header>
   <main>
     <div class="container">
       <div class="main-slot">
         <h1 class="main-slot__name">{{ route.meta.title }}</h1>

         <div class="main-slot__content">
           <slot />
         </div>
       </div>
     </div>
   </main>
   <footer>
     <div class="container">
       Github <a href="https://github.com/francyfox/simourg-test">link</a>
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

.navbar {
  display: flex;
  gap: 20px;
  
  &__item {
    &.active {
      pointer-events: none;
      text-decoration: none;
      color: rgb(var(--primary));
    }
  }
}
</style>