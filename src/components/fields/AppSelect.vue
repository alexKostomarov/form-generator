<template>
  <div class="w-full">
    <label
        class="label"
        v-html="label"
    ></label>
    <div class="w-full relative" ref="target">
      <div

          class="flex justify-between items-center w-full p-2 text-sm cursor-pointer fg-height
          bg-surface
          transition-all
          border rounded-form border-fg-accent hover:border-fg-accent-hover
          focus:outline-hidden focus:ring-2 focus:ring-primary/20
        "
          @click="listOpened = !listOpened"
          :aria-expanded="listOpened"
          aria-haspopup="listbox"
      >
        <span v-if="selectedLabel" class="truncate">{{ selectedLabel }}</span>
        <span v-else class="text-text">{{ placeholder }}</span>
        <arrow :rotate="listOpened ? 180 : 0" class="shrink-0 ml-2"></arrow>
      </div>

      <Transition
          enter-active-class="transition duration-200 ease-out"
          enter-from-class="translate-y-2 opacity-0 scale-95"
          enter-to-class="translate-y-0 opacity-100 scale-100"
          leave-active-class="transition duration-150 ease-in"
          leave-from-class="translate-y-0 opacity-100 scale-100"
          leave-to-class="translate-y-2 opacity-0 scale-95"
      >
        <div
            v-if="listOpened"
            class="absolute left-0 w-full mt-1 px-2 py-1  border rounded-form border-fg-accent bg-surface text-xs overflow-y-auto scrollbar-thin shadow-lg z-50 max-h-60"
            role="listbox"
        >
          <div v-if="search" class="mb-2">
            <input
                v-model="query"
                placeholder="search"
                class="border rounded px-2 py-2 bg-surface text-xs w-full focus:outline-hidden focus:ring-2 focus:ring-primary/20"
                @click.stop
            />
          </div>

          <div>
            <div
                class="cursor-pointer p-2  hover:bg-primary/10 rounded transition-colors"
                v-for="item in list"
                :key="String(item.value)"
                @click="select(item.value, item.disabled)"
                role="option"
                :aria-selected="modelValue === item.value"
            >
              <slot :option="item">
                {{ item.label }}
              </slot>
            </div>
          </div>
        </div>
      </Transition>
    </div>
  </div>

</template>

<script setup lang="ts">
import {ref, computed} from 'vue';
import Arrow from '@/assets/icons/arrow.vue';
import {useClickOutside} from '@/composables/useClickOutside';

type PrimitiveOption =  string | number;

type SelectOption =
    | PrimitiveOption
    | {
  label?: string;
  value: PrimitiveOption;
  disabled?: boolean;
};


const props = withDefaults(defineProps<{
  modelValue: string | number;
  items: SelectOption[];
  search?: boolean;
  placeholder?: string;
  label?: string;
}>(), {
  search: false,
  placeholder: 'Select...',
  label: '&nbsp;'
});

const emit = defineEmits<{
  'update:modelValue': [value: string | number];
}>();


const normalizedItems = computed(() => props.items.map((item) => {
  if (item !== null && typeof item === 'object' && 'value' in item) {
    return {
      label: item.label ?? String(item.value ?? ''),
      value: item.value,
      disabled: Boolean(item.disabled),
    };
  }

  return {
    label: String(item ?? ''),
    value: item,
    disabled: false,
  };
}));

const list = computed(() => {

  if (!props.search || !query.value) {
    return normalizedItems.value;
  }


  const regexp = new RegExp(query.value, 'i');
  return normalizedItems.value.filter((item) => regexp.test(item.label));
});

const selectedLabel = computed(() => {
  const match = normalizedItems.value.find(item => item.value === props.modelValue);
  return match ? match.label : '';
});

const listOpened = ref(false);

const query = ref('');

const select = (value: PrimitiveOption, disabled?: boolean) => {
  if (disabled) {
    return;
  }
  emit('update:modelValue', value);
  listOpened.value = false;
  query.value = '';
};

const target = ref<HTMLElement | null>(null);
useClickOutside(target, () => {
  listOpened.value = false;
});
</script>
