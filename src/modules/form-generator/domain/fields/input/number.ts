import type {BaseType} from '../base'

export interface NumberInputType extends BaseType<'input', number> {
    inputType: 'number',
    min?: number,
    max?: number,
    step?: number,
    readonly?: boolean,
    placeholder?: string
}
