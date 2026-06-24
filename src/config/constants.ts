/**
 * App-wide constants used across multiple features.
 *
 * Per the Folder Structure Guide: once this file exceeds ~150 lines,
 * split by domain (constants/pagination.ts, constants/limits.ts, etc.)
 * No business-feature constants yet — populated as features are built.
 */

export const DEFAULT_PAGE_SIZE = 20;
export const SEARCH_DEBOUNCE_MS = 400;
export const MAX_AVATAR_SIZE_BYTES = 2 * 1024 * 1024; // 2MB, per API spec
