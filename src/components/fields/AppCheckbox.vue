<template>
  <div class="flex justify-start items-center gap-2">
    <div class="relative inline-block h-5 w-5 leading-none">
      <input
          type="checkbox"
          class="peer absolute inset-0 z-10 cursor-pointer opacity-0"
          :checked="model"
          @change="$emit('update:modelValue', ($event.target as HTMLInputElement).checked)"
      />

      <div
          class="h-5 w-5 rounded-md border-[1.5px] border-fg-accent bg-transparent transition-all
             peer-checked:bg-fg-accent peer-checked:border-fg-border
             peer-hover:ring-4 peer-hover:ring-[#d1b89a]/20"
      >
        <div class="flex h-full w-full items-center justify-center pointer-events-none">
          <div class="h-2.5 w-2.5 scale-0 rounded-[2px] bg-black transition-transform duration-200
                    peer-checked:scale-100">
          </div>
        </div>
      </div>
    </div>

    <label v-if="label" class="cursor-pointer select-none">
      <span class="text-sm font-medium text-text-base">
        {{ label }}
      </span>
    </label>
  </div>


</template>

<script setup lang="ts">
const model = defineModel<boolean>();

defineProps<{
  errorState?: any;
  fieldProps?: Record<string, any>;
  name?: string;
  label?: string;
  modelValue?: boolean;
}>();

defineEmits(['blur', 'update:modelValue']);
</script>