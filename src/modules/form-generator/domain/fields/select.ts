import type {BaseType} from './base';

export interface SelectOptionType {
    label: string;
    value: string | number;
}

export interface SelectType extends BaseType<'select', string | number> {
    options: SelectOptionType[],
    placeholder?: string,
    multiple?: boolean
}
