/**
 * @typedef {Object} SessionItem
 * @property {string} id
 * @property {string} materialName
 * @property {'MATCH'|'WARNING'|'REJECT'} status
 */

/**
 * @typedef {Object} Session
 * @property {string} id
 * @property {string} createdAt
 * @property {SessionItem[]} items
 */

export {};
