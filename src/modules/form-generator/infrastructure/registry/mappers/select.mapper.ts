import type { SelectType } from '../../../domain/fields/select';

export const mapSelectProps = (field: SelectType) => ({
    name: field.name,
    label: field.label || '',
    options: (field.options || []).map(opt => ({
        value: opt.value,
        label: opt.label
    })),
    disabled: !!field.disabled,
    multiple: !!field.multiple
});