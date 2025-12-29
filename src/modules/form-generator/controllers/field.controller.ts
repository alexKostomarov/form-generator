import { fieldRegister } from '../infrastructure/registry/field.register';
import type { FieldType } from '../domain/field';
import type { ValidatorEngineInterface } from '../domain/validation';
import { getValueByPath, setValueByPath } from '../utils/object-path';

export class FieldController {
  public errorState = { error: '' };

  private field: FieldType;

    private model: Record<string, any>;

    private validator: ValidatorEngineInterface;

    constructor(
    field: FieldType,
    model: Record<string, any>,
    validator: ValidatorEngineInterface
  ) {
        this.validator = validator;
        this.model = model;
        this.field = field;
    }

  get component() {
    return fieldRegister[this.field.kind as keyof typeof fieldRegister]?.component;
  }

  get schema() {
    return this.field;
  }

  get props() {
    const entry = fieldRegister[this.field.kind as keyof typeof fieldRegister];
    return entry?.propsMapper(this.field as any) ?? {};
  }

  getValue() {
    return getValueByPath(this.model, this.field.modelPath ?? this.field.name);
  }

  setValue(val: any) {
    setValueByPath(this.model, this.field.modelPath ?? this.field.name, val);
  }

  validate(): boolean {
    const result = this.validator.validate(this.getValue(), this.field.rules ?? []);
    this.errorState.error = result === true ? '' : result as string;
    return result === true;
  }

  clearError() {
    this.errorState.error = '';
  }
}