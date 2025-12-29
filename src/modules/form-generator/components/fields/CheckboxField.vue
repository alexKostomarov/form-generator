<template>
  <div class="fg-field-group fg-field-checkbox" :class="{ 'has-error': errorState.error }">
    <input
        v-model="model"
        type="checkbox"
        class="fg-checkbox"
        @blur="$emit('blur')"
        :id="name"
        :name="name"
        :aria-labelledby="label ? `${name}-label` : undefined"
    />
    <label
        v-if="label"
        class="fg-label"
        :for="name"
        :id="`${name}-label`"
    >

      <span class="fg-label">{{ label }}</span>
    </label>
    <span v-if="errorState.error" class="fg-error-message">{{ errorState.error }}</span>
  </div>
</template>

<script setup lang="ts">
const model = defineModel<boolean>();

defineProps<{
  errorState?: any;
  fieldProps?: Record<string, any>;
  name?: string;
  label?: string;
}>();

defineEmits(['blur']);
</script>




