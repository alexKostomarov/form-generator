<template>
  <div class="w-full">
    <label
        v-if="label"
        class=""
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
        class="w-full p-2
          border rounded-form border-fg-accent hover:border-fg-accent-hover
          focus:outline-hidden focus:ring-2 focus:ring-primary/20"
        :aria-labelledby="label ? `${name}-label` : undefined"
        @blur="$emit('blur')"
    />
    <p v-if="errorState?.error" class="custom-error text-sm text-red-500 fg-height">
      {{ errorState?.error }}
    </p>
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

<style scoped>

</style>