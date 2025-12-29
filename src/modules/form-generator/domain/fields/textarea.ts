import type {BaseType} from './base';

export interface TextareaType extends BaseType<'textarea', string > {
    rows?: number,
    placeholder?: string
}
