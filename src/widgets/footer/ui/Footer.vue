<script setup lang="ts">
const year = new Date().getFullYear()
</script>

<template>
  <footer class="border-t px-6 py-8">
    <div class="mx-auto flex max-w-7xl items-center justify-between">
      <span class="text-sm font-semibold">Quick Nuxt Boilerplate</span>
      <nav class="flex gap-6">
        <NuxtLink href="/about" class="text-sm text-gray-500 hover:text-black">About</NuxtLink>
        <NuxtLink href="/contact" class="text-sm text-gray-500 hover:text-black">Contact</NuxtLink>
      </nav>
      <p class="text-sm text-gray-400">© {{ year }} Quick Nuxt Boilerplate</p>
    </div>
  </footer>
</template>
