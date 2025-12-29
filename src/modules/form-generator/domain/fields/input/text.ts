import type {BaseType} from '../base'


export interface TextInputType extends BaseType<'input', number> {
    inputType: 'text' | 'email' | 'password' | 'phone' | 'date',
    min?: number,
    max?: number,
    step?: number,
    readonly?: boolean,
    placeholder?: string,
    pattern?: string
}
