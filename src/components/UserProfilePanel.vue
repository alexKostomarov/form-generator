<template>
  <div class="relative inline-block text-left" ref="widgetRef">
    <button
        @click="isOpen = !isOpen"
        type="button"
        class="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-primary/20 text-xs font-bold text-primary transition-all hover:scale-105 active:scale-95 focus:outline-hidden"
    >
      {{ initials }}
    </button>

    <Transition
        enter-active-class="transition duration-200 ease-out"
        enter-from-class="translate-y-2 opacity-0 scale-95"
        enter-to-class="translate-y-0 opacity-100 scale-100"
        leave-active-class="transition duration-150 ease-in"
        leave-from-class="translate-y-0 opacity-100 scale-100"
        leave-to-class="translate-y-2 opacity-0 scale-95"
    >
      <div
          v-if="isOpen"
          class="absolute right-0 top-10 z-50 w-64 overflow-hidden rounded-xl border border-border  p-0 shadow-2xl bg-surface"
      >
        <div class="bg-primary/5 p-4 border-b border-border">
          <div class="flex items-center gap-3">
            <div class="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary text-white font-bold">
              {{ initials }}
            </div>
            <div class="min-w-0">
              <p class="truncate text-sm font-bold text-text-base">{{ profile.firstName || 'Unknown' }}</p>
              <p class="truncate text-xs text-text-muted">{{ profile.email || 'no-email@example.com' }}</p>
            </div>
          </div>
        </div>

        <div class="p-4 space-y-3">
          <div class="flex justify-between text-xs">
            <span class="text-text-muted">Телефон:</span>
            <span class="font-medium text-text-base">{{ profile.phone || '—' }}</span>
          </div>

        </div>
      </div>
    </Transition>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import { useStore } from 'vuex';
import { useClickOutside } from '@/composables/useClickOutside';

const store = useStore();
const profile = computed(() => store.state.profile);

const isOpen = ref(false);
const widgetRef = ref<HTMLElement | null>(null);

const initials = computed(() => 
  profile.value.firstName?.[0]?.toUpperCase() ?? 'U'
);

useClickOutside(widgetRef, () => {
  isOpen.value = false;
});
</script>