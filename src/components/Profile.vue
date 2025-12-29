<template>
  <h2>Form A</h2>
  <FormGenerator
      :schema="profileSchema"
      :model="localUserData"
      @update:model="handleSave"
  >

  </FormGenerator>

</template>

<script setup lang="ts">
import {reactive} from 'vue';
import FormGenerator from '@/modules/form-generator/components/FormGenerator.vue';
import { profileSchema } from '@/mocks/schemas.ts';

import {useStore} from "vuex";
import type { RootState } from '@/store/index.ts';

const store = useStore<RootState>();

const localUserData = reactive({ ...store.state.profile });

const handleSave = (data: any) => {
  console.log('handleSave',data)
  store.dispatch('saveProfile', { ...data });
};

</script>
