import { mapInputProps } from './input.mapper';
import { mapSelectProps } from './select.mapper';
import { mapCheckboxProps } from './checkbox.mapper';
import { mapTextareaProps } from './textarea.mapper';
import {mapFallbackProps} from "./fallback.ts";


export const mappers = {
    input: mapInputProps,
    select: mapSelectProps,
    checkbox: mapCheckboxProps,
    textarea: mapTextareaProps,
    fallback: mapFallbackProps
} as const;
