<template>
  <div class="fg-field-group" :class="{ 'has-error': errorState?.error }">
    <label
        v-if="label"
        class="fg-label"
        :for="name"
        :id="`${name}-label`"
    >{{ label }}</label>

    <textarea
        v-model="model"
        class="fg-input fg-textarea"
        :rows="fieldProps?.rows || 3"
        @blur="$emit('blur')"
        :id="name"
        :name="name"
        :aria-labelledby="label ? `${name}-label` : undefined"
    ></textarea>

    <span v-if="errorState?.error" class="fg-error-message">{{ errorState?.error }}</span>
  </div>
</template>

<script setup lang="ts">

const model = defineModel<string>({ default: '' });

defineProps<{
  errorState?: any;
  fieldProps?: Record<string, any>;
  name?: string;
  label?: string;
}>();


defineEmits(['blur']);
</script>
