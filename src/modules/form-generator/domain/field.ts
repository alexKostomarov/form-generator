/*
* Определения типов полей формы
*/

import type { CheckboxType} from './fields/checkbox';
import type { InputType } from './fields/input';
import type { TextareaType } from './fields/textarea';
import type { SelectType} from './fields/select';
import type { FallbackType } from './fields/fallback';

/*
* type guards
*/
export const isInputField = (field: FieldType) => field.kind === 'input';
export const isCheckboxField = (field: FieldType) => field.kind === 'checkbox';
export const isSelectField = (field: FieldType) => field.kind === 'select';
export const isTextareaField = (field: FieldType) => field.kind === 'textarea';

//Для проверки в рантайме
export const FieldTypes= ['input', 'checkbox', 'select', 'textarea', 'fallback'] as const;
/*
* Union тип полей формы
*/
export type FieldType = CheckboxType | InputType| TextareaType | SelectType | FallbackType;
