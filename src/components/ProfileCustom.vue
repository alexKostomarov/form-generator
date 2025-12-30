<template>
  <h1 class="mb-4 font-bold">Form A</h1>
  <FormGenerator
      :schema="profileSchema"
      :model="localUserData"
      @update:model="handleSave"
      class=""
  >
    <template #input="{ value, schema, onInput, onBlur, errorState }">
      <app-input
          :model-value="value"
          :input-type="schema.inputType"
          :label="schema.label"
          :name="schema.name"
          :error-state="errorState"
          @update:model-value="onInput"
          @blur="onBlur"
      />
    </template>

    <template #checkbox="{ value, schema, onInput, onBlur, errorState}">
      <app-checkbox
          :model-value="value"
          :label="schema.label"
          :name="schema.name"
          :error-state="errorState"
          @update:model-value="onInput"
          @blur="onBlur"
      />
    </template>

    <template #select="{ value, schema, onInput, onBlur, errorState}">
      <app-select
          :model-value="value"
          :items="schema.options"
          :name="schema.name"
          :placeholder="schema.label"
          :error-state="errorState"
          :search="true"
          @update:model-value="onInput"
          @blur="onBlur"
      />
    </template>

  </FormGenerator>

</template>
<style scoped>

</style>
<script setup lang="ts">
import { computed } from 'vue';
import FormGenerator from '@/modules/form-generator/components/FormGenerator.vue';
import { profileSchema } from '@/mocks/schemas.ts';
import AppInput from "@/components/fields/AppInput.vue";
import {useStore} from "vuex";
import type { RootState } from '@/store/index.ts';
import AppCheckbox from "@/components/fields/AppCheckbox.vue";
import AppSelect from "@/components/fields/AppSelect.vue";

const store = useStore<RootState>();

const localUserData = computed(() => store.state.profile);

const handleSave = (data: any) => {
  store.dispatch('saveProfile', data);
};

</script>
