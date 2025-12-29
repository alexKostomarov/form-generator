import type { InputType } from '../../../domain/fields/input';

export const mapInputProps = (field: InputType) => ({
    name: field.name,
    label: field.label || '',
    type: field.inputType || 'text',
    placeholder: field.placeholder,
    disabled: !!field.disabled,
    readonly: !!field.readonly,
    min: field.min,
    max: field.max,
    step: field.step
});