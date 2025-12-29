import type {ValidationResult} from "@/modules/form-generator/domain/validation";

export const validators = {
    required: (value: any): ValidationResult => {
        const isEmpty = value === null || value === undefined || (typeof value === 'string' && value.trim() === '') || (Array.isArray(value) && value.length === 0);
        return isEmpty ? 'Это поле обязательно' : true;
    },

    pattern: (value: any, pattern: string | RegExp): ValidationResult => {
        const regex = typeof pattern === 'string' ? new RegExp(pattern) : pattern;
        return regex.test(String(value)) ? true : 'Неверный формат данных';
    },

    email: (value: any): ValidationResult => {
        if (!value) return true; // Пустое значение проверяет 'required'
        const regex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
        return regex.test(String(value)) ? true : 'Некорректный формат email';
    },

    phone: (value: any): ValidationResult => {
        if (!value) return true;
        console.log('phone')
        const regex = /^\+?[1-9]\d{1,14}$/;
        return regex.test(String(value).replace(/[\s()-]/g, '')) ? true : 'Неверный формат телефона';
    },

    url: (value: any): ValidationResult => {
        if (!value) return true;
        try {
            new URL(String(value));
            return true;
        } catch {
            return 'Некорректный URL адрес';
        }
    },

    min: (value: any, min: number): ValidationResult => {
        const num = parseFloat(value);
        return !isNaN(num) && num >= min ? true : `Минимальное значение: ${min}`;
    },

    max: (value: any, max: number): ValidationResult => {
        const num = parseFloat(value);
        return !isNaN(num) && num <= max ? true : `Максимальное значение: ${max}`;
    },

    minLength: (value: any, min: number): ValidationResult => {
        return String(value || '').length >= min ? true : `Минимум символов: ${min}`;
    },

    maxLength: (value: any, max: number): ValidationResult => {
        return String(value || '').length <= max ? true : `Максимум символов: ${max}`;
    }
};