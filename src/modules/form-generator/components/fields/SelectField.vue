<template>
  <div class="fg-field-group" :class="{ 'has-error': errorState.error }">
    <label
        v-if="label"
        class="fg-label"
        :for="name"
        :id="`${name}-label`"
    >{{ label }}</label>
    <select
        v-model="model"
        :id="name"
        :name="name"
        :aria-labelledby="label ? `${name}-label` : undefined"
        class="fg-select"
        @blur="$emit('blur')"
    >
      <option v-for="opt in fieldProps?.options" :key="opt.value" :value="opt.value">
        {{ opt.label }}
      </option>
    </select>
    <span v-if="errorState.error" class="fg-error-message">{{ errorState.error }}</span>
  </div>
</template>

<script setup lang="ts">
const model = defineModel<any>();

defineProps<{
  name?: string;
  label?: string;
  errorState?: any;
  fieldProps?: Record<string, any>;
}>();

defineEmits(['blur']);
</script>
