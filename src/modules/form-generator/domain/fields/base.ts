import type {ValidationRule} from "../validation";

export interface BaseType<K extends string, V> {
    name: string,
    kind: K, // Тип поля input | select | checkbox | textarea
    modelPath?: string, // ключ модели со значениями( имя поля в модели данных)
    componentId?: string; // на случай если нужно будет в реестре заменить реализацию
    label?: string,
    required?: boolean,
    disabled?: boolean,
    rules?: ValidationRule[], //Правила валидации, пока определены два
    default?: V // Значение по умолчанию для поля string | number | boolean
}
