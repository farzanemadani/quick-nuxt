<script setup lang="ts">
const links = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
]
</script>

<template>
  <header class="border-b px-6 py-4">
    <div class="mx-auto flex max-w-7xl items-center justify-between">
      <NuxtLink href="/" class="text-xl font-bold">Quick Nuxt Boilerplate</NuxtLink>
      <nav class="flex gap-6">
        <NuxtLink
          v-for="link in links"
          :key="link.href"
          :href="link.href"
          class="text-sm text-gray-600 hover:text-black"
        >
          {{ link.label }}
        </NuxtLink>
      </nav>
    </div>
  </header>
</template>
