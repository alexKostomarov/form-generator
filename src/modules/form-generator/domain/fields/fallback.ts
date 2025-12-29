import type { BaseType } from './base';

export interface FallbackType extends BaseType<'fallback', never> {
    originalKind?: string;
    errorMessage: string;
}