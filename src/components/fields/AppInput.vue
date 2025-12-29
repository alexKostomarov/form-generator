<template>
  <div class="w-full">
    <label
        v-if="label"
        class=""
        :for="name"
        :id="`${name}-label`"
    >
      {{ label }}</label>

    <div class="w-2/3">
      <input
          v-model="model"
          :id="name"
          :name="name"
          :type="inputType || 'text'"
          v-bind="fieldProps"
          class="w-full text-shadow-teal-200 p-2 border border-orange-300 rounded-lg"
          :aria-labelledby="label ? `${name}-label` : undefined"
          @blur="$emit('blur')"
      />
      <p v-if="errorState?.error" class="custom-error text-sm text-red-500">{{ errorState?.error }}</p>
    </div>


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