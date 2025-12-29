<template>
  <div class="fg-field-group" :class="{ 'has-error': errorState.error }">
    <label>
      {{fieldProps?.Name ?? 'Error'}}
    </label>
    <div class="fg-fallback-container">
      <button
          type="button"
          class="fg-fallback-trigger"
          @click="isOpen = !isOpen"
          :title="fieldProps?.message || 'Ошибка конфигурации'"
      >
        <span class="fg-fallback-icon">!</span>
      </button>

      <Transition name="fg-fade">
        <div v-if="isOpen" class="fg-fallback-popover">
          <div class="fg-fallback-header">
            <strong>Ошибка конфигурации</strong>
            <button @click="isOpen = false" class="fg-fallback-close">&times;</button>
          </div>
          <div class="fg-fallback-body">
            <p>{{ fieldProps?.message }}</p>
            <code v-if="fieldProps?.details" class="fg-fallback-details">
              {{ fieldProps.details }}
            </code>
          </div>
        </div>
      </Transition>
    </div>
  </div>

</template>

<script setup lang="ts">
import { ref } from 'vue';

defineProps<{
  label?: string;
  errorState?: any;
  inputType?: string;
  fieldProps?: Record<string, any>;
}>();

const isOpen = ref(false);
</script>

<style scoped>

.fg-fallback-container {
  position: relative;
  display: flex;
  align-items: center;
  width: 100%;
  border: 1px solid var(--fg-color-border, #e5e5e5);
}

.fg-fallback-trigger {
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background-color: var(--fg-color-error, #dc2626);
  color: white;
  border: none;
  font-weight: bold;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: var(--fg-transition, all 0.2s);
}

.fg-fallback-trigger:hover {
  transform: scale(1.1);
  filter: brightness(1.1);
}

.fg-fallback-popover {
  position: absolute;
  top: calc(100% + 8px);
  left: 0;
  z-index: 100;
  width: 280px;
  background-color: var(--fg-color-bg, #ffffff);
  border: 1px solid var(--fg-color-border, #e5e5e5);
  border-radius: var(--fg-radius, 6px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  padding: 12px;
}

.fg-fallback-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
  color: var(--fg-color-error, #dc2626);
}

.fg-fallback-body p {
  margin: 0 0 8px 0;
  font-size: var(--fg-font-size-sm, 0.875rem);
  color: var(--fg-color-text, #1a1a1a);
}

.fg-fallback-details {
  display: block;
  background: var(--fg-color-bg-input, #f9f9f9);
  padding: 6px;
  border-radius: 4px;
  font-size: 0.75rem;
  overflow-x: auto;
}

.fg-fallback-close {
  background: none;
  border: none;
  font-size: 1.2rem;
  cursor: pointer;
  color: var(--fg-color-muted, #767676);
}

/* Анимация */
.fg-fade-enter-active, .fg-fade-leave-active {
  transition: opacity 0.2s ease;
}
.fg-fade-enter-from, .fg-fade-leave-to {
  opacity: 0;
}
</style>