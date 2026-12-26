/**
 * Falsy values are treated as empty, except numbers and bigints:
 * `0` is a valid value and must not be dropped.
 */
export const _isEmpty = (value: unknown) =>
  !value && typeof value !== 'number' && typeof value !== 'bigint'
