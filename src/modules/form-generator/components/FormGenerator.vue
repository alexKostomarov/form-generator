<template>
  <form @submit.prevent="handleSave" class="form-generator fg-grid-layout" novalidate>
    <div v-for="[name, fieldCtrl] in controller.fields" :key="name">
      <FieldRenderer :field-controller="fieldCtrl" >
        <!-- Перебираем все слоты и передаем их в FieldRenderer -->
        <template v-for="(_, slotName) in $slots" #[slotName]="slotProps">
          <slot :name="slotName" v-bind="slotProps" />
        </template>
      </FieldRenderer>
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
import { reactive, watch, toRaw, shallowRef} from 'vue';
import { FormController } from '../controllers/form.controller';
import FieldRenderer from './FieldRenderer.vue';

const props = defineProps<{
  schema: any;
  model: Record<string, any>; // Оригинальная модель из пропсов
}>();

const emit = defineEmits(['update:model', 'cancel']);

/**
 * локальна копия модели  - вся работа с ней
 */
const draftModel = reactive(structuredClone(toRaw(props.model)));

/**
 * Контроллер работает с копией
 */
const controller = shallowRef(new FormController(props.schema, draftModel));


// Если внешняя модель изменилась
watch(() => props.model, (newVal) => {
  Object.assign(draftModel, structuredClone(toRaw(newVal)));
}, { deep: true });


// Копируем данные из оригинала обратно в черновик
const resetForm = () => {

  Object.assign(draftModel, structuredClone(toRaw(props.model)));

  controller.value.clearErrors();
};

const handleSave =  () => {
  const isValid = controller.value.validate();
  console.log('isValid', isValid);
  if (isValid) {
    emit('update:model', JSON.parse(JSON.stringify(draftModel)));
  }
};


</script>