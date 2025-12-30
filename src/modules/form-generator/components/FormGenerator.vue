<template>
  <form @submit.prevent="handleSave" class="form-generator" novalidate>
    <div class="fg-grid-layout">
      <div v-for="[name, fieldCtrl] in controller.fields" :key="name">
        <FieldRenderer :field-controller="fieldCtrl" >
          <!-- Перебираем все слоты и передаем их в FieldRenderer -->
          <template v-for="(_, slotName) in $slots" #[slotName]="slotProps">
            <slot :name="slotName" v-bind="slotProps" />
          </template>
        </FieldRenderer>
      </div>
    </div>
    <div class="form-actions">
      <slot name="actions" :controller="controller" :save="handleSave">
        <button type="submit">Сохранить</button>
        <button type="button" @click="resetForm">Сбросить</button>
      </slot>
    </div>
  </form>
</template>

<script setup lang="ts">
import { reactive, watch, shallowRef} from 'vue';
import { FormController } from '../controllers/form.controller';
import FieldRenderer from './FieldRenderer.vue';

const props = defineProps<{
  schema: any;
  model: Record<string, any>;
}>();

const emit = defineEmits(['update:model', 'cancel']);

const draftModel = reactive({ ...props.model });

const controller = shallowRef(new FormController(props.schema, draftModel));


watch(() => props.model, (newVal) => {
  Object.assign(draftModel, newVal);
}, { deep: true });

const resetForm = () => {
  Object.assign(draftModel, props.model);
  controller.value.clearErrors();
};

const handleSave = () => {
  if (controller.value.validate()) {
    emit('update:model', { ...draftModel });
  }
};
</script>