import { fieldRegister } from '../infrastructure/registry/field.register';
import type { FieldType } from '../domain/field';
import type {ValidatorEngineInterface} from '../domain/validation';

/**
 * Утилиты для глубокого доступа к объекту по строковому пути
 */
const getValueByPath = (obj: any, path: string) => {
    return path.split('.').reduce((acc, key) => acc?.[key], obj);
};

const setValueByPath = (obj: any, path: string, value: any) => {
    const keys = path.split('.');
    const lastKey = keys.pop()!;
    const target = keys.reduce((acc, key) => {
        if (!acc[key]) acc[key] = {};
        return acc[key];
    }, obj);
    target[lastKey] = value;
};

export class FieldController {

    public errorState = { // Это станет реактивным в рендерере поля!!!!
        error: '',
    };

    private field: FieldType;

    private model: Record<string, any>;

    private readonly validator: ValidatorEngineInterface;

    constructor(field: FieldType, model: Record<string, any>, validator: ValidatorEngineInterface ) {
        this.validator = validator;
        this.model = model;
        this.field = field;
    }

    // Получение компонента из реестра
    public get component() { //keyof typeof fieldRegister = input | select |...
        const entry = fieldRegister[this.field.kind as keyof typeof fieldRegister];
        return entry?.component;
    }

    public get schema() {
        return this.field;
    }

    // Получение пропсов
    public get props() {
        const entry = fieldRegister[this.field.kind as keyof typeof fieldRegister];
        return entry ? entry.propsMapper(this.field as any) : {};
    }

    public getValue() {
        return getValueByPath(this.model, this.field.modelPath ?? this.field.name);
    }

    public setValue(val: any) {
        setValueByPath(this.model, this.field.modelPath ?? this.field.name, val);
    }
    validate(): boolean {
        const result = this.validator.validate( this.getValue(), this.field.rules ?? [] );
        this.errorState.error = result === true ? '' : result as string;
        return result === true;
    }

    clearError() { this.errorState.error  = ''; }
}