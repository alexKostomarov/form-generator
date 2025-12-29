<template>
  <div class="field-renderer">
    <slot
        v-if="slots[props.fieldController.schema.kind]"
        :name="props.fieldController.schema.kind"
        v-bind="slotContext"
    />

    <component
        v-else
        :is="props.fieldController.component"
        :fieldProps="props.fieldController.props"
        v-model="value"
        :name="props.fieldController.schema.name"
        :label="props.fieldController.schema.label"
        :error-state="props.fieldController.errorState"
        @blur="props.fieldController.validate()"
    />
  </div>
</template>

<script setup lang="ts">
import { computed, reactive, useSlots } from 'vue';
import type { FieldController } from '../controllers/field.controller';

const props = defineProps<{
  fieldController: FieldController;
}>();



// хак для реактивности.
props.fieldController.errorState = reactive(props.fieldController.errorState);

const value = computed({
  get: () => props.fieldController.getValue(),
  set: (val) => props.fieldController.setValue(val)
});



const slots = useSlots();

const slotContext = computed(() => ({
  value: value.value,
  errorState: props.fieldController.errorState,
  schema: props.fieldController.schema,
  props: props.fieldController.props,
  name: props.fieldController.schema.name,
  label: props.fieldController.schema.label,
  onInput: (val: any) => { value.value = val },
  onBlur: () => props.fieldController.validate()
}));
</script>