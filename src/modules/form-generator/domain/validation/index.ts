export type ValidationResult = string | boolean;

/*
Тип и интерфейс валидации. Конкретная реализация самописная, но можно использовать готовые библиотеки
*/

export type ValidationRule =
    | { type: 'required'; message?: string }
    | { type: 'pattern'; pattern: string | RegExp; message?: string }
    | { type: 'email'; message?: string }
    | { type: 'phone'; message?: string }
    | { type: 'url'; message?: string }
    | { type: 'min'; value: number; message?: string }
    | { type: 'max'; value: number; message?: string }
    | { type: 'minLength'; value: number; message?: string }
    | { type: 'maxLength'; value: number; message?: string };

export interface ValidatorEngineInterface {
    validate(value: unknown, rules: ValidationRule[]): ValidationResult;
}
