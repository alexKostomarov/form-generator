<template>
  <header class="sticky top-0 z-50 w-full border-b border-white/10 bg-surface/80 backdrop-blur-md">
    <nav class="mx-auto flex h-16 max-w-(--radius-form) items-center px-4 md:px-8" style="max-width: 1280px;">
      <div class="text-xl font-bold tracking-tight text-primary">
        Form <span class="text-text-base">Engine</span>
      </div>

      <div class="ml-10 flex items-center gap-6">
        <router-link
            to="/form-generator/profile"
            class="text-sm font-medium text-text-base/70 transition-colors hover:text-primary"
            active-class="!text-primary !font-semibold"
        >
          Profile
        </router-link>

        <router-link
            to="/form-generator/profile-custom"
            class="text-sm font-medium text-text-base/70 transition-colors hover:text-primary"
            active-class="!text-primary !font-semibold"
        >
          Profile custom
        </router-link>

        <router-link
            to="/form-generator/settings"
            class="text-sm font-medium text-text-base/70 transition-colors hover:text-primary"
            active-class="!text-primary !font-semibold"
        >
          Settings
        </router-link>
      </div>

      <div class="ml-auto">
        <user-profile-panel />
      </div>
    </nav>
  </header>

  <main class="mx-auto max-w-[1280px] p-4 md:p-8">
    <router-view />
  </main>
</template>

<script setup lang="ts">

import UserProfilePanel from '../components/UserProfilePanel.vue';

</script>

