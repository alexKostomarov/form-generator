import type { CheckboxType } from '../../../domain/fields/checkbox';

export const mapCheckboxProps = (field: CheckboxType) => ({
    name: field.name,
    label: field.label || '',
    disabled: !!field.disabled
});