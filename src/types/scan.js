/**
 * @typedef {Object} ExtractedLabel
 * @property {string} field
 * @property {string} value
 * @property {number} confidence
 */

/**
 * @typedef {Object} ScanResult
 * @property {string} id
 * @property {'MATCH'|'WARNING'|'REJECT'} status
 * @property {ExtractedLabel[]} labels
 */

export {};
