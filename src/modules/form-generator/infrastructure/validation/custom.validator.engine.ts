import type {ValidationResult, ValidationRule, ValidatorEngineInterface} from '../../domain/validation';
import {  validators} from "./rules.ts";

export class CustomValidatorEngine implements ValidatorEngineInterface {
    /**
     * Проходит по всем правилам. Возвращает true или строку с ошибкой.
     */
    validate(value: unknown, rules: ValidationRule[]): ValidationResult {
        for (const rule of rules) {
            const result = this.applyRule(value, rule);
            if (result !== true) {
                return rule.message || result;
            }
        }
        return true;
    }

    private applyRule(value: unknown, rule: ValidationRule): ValidationResult {
        switch (rule.type) {
            case 'required':
                return validators.required(value);

            case 'pattern':
                return validators.pattern(value, rule.pattern);

            case 'email':
                return validators.email(value);

            case 'phone':
                return validators.phone(value);

            case 'url':
                return validators.url(value);

            case 'min':
                return validators.min(value, rule.value);

            case 'max':
                return validators.max(value, rule.value);

            case 'minLength':
                return validators.minLength(value, rule.value);

            case 'maxLength':
                return validators.maxLength(value, rule.value);

            default:
                // Если пришло неизвестное правило — считаем его валидным (инженерный пофигизм)
                return true;
        }
    }
}
