<template>
  <h1 class="mb-4 font-bold">Form A</h1>
  <FormGenerator
      :schema="profileSchema"
      :model="localUserData"
      @update:model="handleSave"
      class="grid gap-4 grid-cols-1 md:grid-cols-3"
  >
    <template #input="{ value, schema, name, label, onInput, onBlur, errorState }">
      <app-input
          :model-value="value"
          :input-type="schema.inputType"
          :label="label"
          :name="name"
          :error-state="errorState"
          @update:model-value="onInput"
          @blur="onBlur"
      />
    </template>

    <template #checkbox="{ value, schema, onInput, onBlur, errorState}">
      <app-checkbox
          ::model-value="value"
          :input-type="schema.inputType"
          :label="schema.label"
          :name="schema.name"
          :error-state="errorState"
          @update:model-value="onInput"
          @blur="onBlur"
      />
    </template>
  </FormGenerator>

</template>

<script setup lang="ts">
import { computed } from 'vue';
import FormGenerator from '@/modules/form-generator/components/FormGenerator.vue';
import { profileSchema } from '@/mocks/schemas.ts';
import AppInput from "@/components/fields/AppInput.vue";
import {useStore} from "vuex";
import type { RootState } from '@/store/index.ts';
import AppCheckbox from "@/components/fields/AppCheckbox.vue";

const store = useStore<RootState>();

// Упрощение: используем computed вместо reactive копии
const localUserData = computed(() => store.state.profile);

const handleSave = (data: any) => {
  store.dispatch('saveProfile', data);
};

</script>
