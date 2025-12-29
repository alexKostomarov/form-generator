import type { FallbackType } from '../../../domain/fields/fallback';

export const mapFallbackProps = (field: FallbackType) => ({
    message: field.errorMessage,
    details: `Kind: ${field.originalKind || 'unknown'}, Name: ${field.name}`
});