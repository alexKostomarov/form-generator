import type { FormType } from '../domain/form';
import {type FieldType, FieldTypes} from '../domain/field';
import {InputKindTypes} from "@/modules/form-generator/domain/fields/input";

export class SchemaParser {
    public static parse(raw: any): FormType {
        const fields = Array.isArray(raw?.fields)
            ? raw.fields.map((f: any) => this.parseField(f))
            : [];
        return { fields };
    }

    private static parseField(field: any): FieldType {


        if (!field || typeof field !== 'object') {
            return {
                kind: 'fallback',
                name: `error_${Math.random().toString(36).slice(2, 11)}`,
                errorMessage: 'Field is not an object',
                originalKind: undefined
            }
        }

        if (!field.name) {
            return {
                kind: 'fallback',
                name: `error_${Math.random().toString(36).slice(2, 11)}`,
                errorMessage: 'Field "name" is missing',
                originalKind: field?.kind
            };
        }

        if ( !field.kind || !FieldTypes.includes(field.kind) ) {
            return {
                kind: 'fallback',
                name: field.name,
                errorMessage: 'Field "kind" is missing',
                originalKind: undefined
            };
        }

        if (field.kind === 'input') {

            const inputType = field.inputType;


            if (!field.inputType) {
                return {
                    kind: 'fallback',
                    name: field.name,
                    errorMessage: 'inputType is missing for kind "input"',
                    originalKind: field?.kind
                };
            }

            if (!(InputKindTypes as readonly string[]).includes(field.inputType)) {
                return {
                    kind: 'fallback',
                    name: field.name,
                    errorMessage: `Invalid inputType: "${inputType}"`,
                    originalKind: field?.kind
                };

            }
        }
        
       //нормализуем хотя бы частично
        return {
            ...field,
            modelPath: field.modelPath ?? field.name,
            rules: field.rules ?? []
        };
    }
}