import type { TextareaType } from '../../../domain/fields/textarea';

export interface TextareaUiProps {
    name: string;
    label: string;
    placeholder?: string;
    rows: number;
    disabled: boolean;
}

export const mapTextareaProps = (field: TextareaType): TextareaUiProps => ({
    name: field.name,
    label: field.label || '',
    placeholder: field.placeholder,
    rows: field.rows || 3,
    disabled: !!field.disabled
});