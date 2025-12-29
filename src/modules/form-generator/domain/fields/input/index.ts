import type { NumberInputType} from './number';
import type { TextInputType } from './text';

//тип видов инпута
export const InputKindTypes = ['text', 'email', 'password', 'number', 'phone', 'date'] as const;
export type InputKindType = typeof InputKindTypes[number];

export * from './number';
export * from './text';

//тип поля инпута
export type InputType =  NumberInputType | TextInputType;
