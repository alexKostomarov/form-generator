<template>
  <h1>Settings</h1>

  <div class="flex flex-col gap-1.5 w-full max-w-[200px] mt-5">
    <label class="text-[10px] font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 ml-1">
      Тема оформления
    </label>

    <div class="relative group">
      <select
          :value="currentTheme"
          @change="updateTheme"
          class="w-full cursor-pointer appearance-none rounded-[6px] border border-zinc-300 dark:border-zinc-700
               bg-white dark:bg-zinc-800 px-3 py-2 text-xs text-zinc-900 dark:text-zinc-100
               transition-all duration-200
               focus:border-[#d1b89a] focus:ring-2 focus:ring-[#d1b89a]/20 focus:outline-none
               hover:border-zinc-400 dark:hover:border-zinc-600"
      >
        <option value="system">Системная</option>
        <option value="light">Светлая</option>
        <option value="dark">Темная</option>
      </select>

      <div class="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3 text-zinc-400">
        <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="m6 9 6 6 6-6"/>
        </svg>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useStore } from 'vuex';
import {computed} from "vue";


const store = useStore();

const currentTheme = computed(() => store.state.settings.theme);

const updateTheme = (event: Event) => {
  const val = (event.target as HTMLSelectElement).value;
  store.dispatch('saveSettings', { theme: val });
};
</script>
