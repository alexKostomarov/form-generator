import type {ValidatorEngineInterface} from '../domain/validation';
import { CustomValidatorEngine } from '../infrastructure/validation/custom.validator.engine';
import {FieldController} from "./field.controller.ts";
import {SchemaParser} from "../infrastructure/schema-parser.ts";

export class FormController {

    readonly fields: Map<string, FieldController>;

    private readonly model: Record<string, any>;

    private readonly validator: ValidatorEngineInterface = new CustomValidatorEngine();

    constructor(
        schema: any,
        model: Record<string, any>,
        validator: ValidatorEngineInterface = new CustomValidatorEngine()
    ) {
        this.validator = validator;
        this.model = model;
        this.fields = new Map();


        const form = SchemaParser.parse(schema);

        // Инициализируем контроллеры полей
        for (const field of form.fields) {
            this.fields.set(
                field.name,
                new FieldController(field, this.model, this.validator)
            );
        }

    }


    validate(): boolean {

        let valid = true;

        for (const field of this.fields.values()) {
            if ( !field.validate()) valid = false;
        }

        return valid;
    }

    clearErrors(): void {
        for (const field of this.fields.values()) {
            field.clearError();
        }
    }

    getValues(): Record<string, any> {
        return this.model;
    }


    isValid(): boolean {
        return [...this.fields.values()].every(f => f.errorState.error === '');
    }

    async submit(handler: (data: Record<string, any>) => Promise<void>): Promise<boolean> {
        if (!this.validate()) return false;

        await handler(this.getValues());
        return true;
    }
}

