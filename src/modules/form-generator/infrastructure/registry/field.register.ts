import {type Component, defineAsyncComponent} from 'vue';
import { mappers } from './mappers';
import type {FieldType} from "../../domain/field.ts";

export interface RegisterEntry {

    component: Component;

    // Маппер доменных свойств в пропсы элемента разметки
    propsMapper: (field: FieldType) => Record<string, any>;

}

export const fieldRegister = {
    input: {
        component: defineAsyncComponent(() => import('../../components/fields/InputField.vue')),
        propsMapper: mappers.input
    },
    textarea: {
        component: defineAsyncComponent(() => import('../../components/fields/TextareaField.vue')),
        propsMapper: mappers.textarea,
    },
    select: {
        component: defineAsyncComponent(() => import('../../components/fields/SelectField.vue')),
        propsMapper: mappers.select
    },
    checkbox: {
        component: defineAsyncComponent(() => import('../../components/fields/CheckboxField.vue')),
        propsMapper: mappers.checkbox
    },
    fallback: {
        component: defineAsyncComponent(() => import('../../components/fields/ErrorField.vue')),
        propsMapper: mappers.fallback
    }
};