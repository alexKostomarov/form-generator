<template>
  <div class="fg-field-group" :class="{ 'has-error': errorState.error }">
    <label
        v-if="label"
        class="fg-label"
        :for="name"
        :id="`${name}-label`"
    >
      {{ label }}
    </label>
    <input
        v-model="model"
        :id="name"
        :name="name"
        :type="inputType || 'text'"
        v-bind="fieldProps"
        class="fg-input"
        :aria-labelledby="label ? `${name}-label` : undefined"
        @blur="$emit('blur')"
    />
    <span v-if="errorState?.error" class="fg-error-message">{{ errorState?.error }}</span>
  </div>
</template>

<script setup lang="ts">
const model = defineModel<string | number>();

defineProps<{
  name?: string;
  label?: string;
  errorState?: any;
  inputType?: string;
  fieldProps?: Record<string, any>;
}>();

defineEmits(['blur']);
</script>
