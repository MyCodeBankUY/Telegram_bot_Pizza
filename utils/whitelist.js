// utils/whitelist.js

export const WHITELIST = [8215303093]; // tu ID de Telegram

export function isAuthorized(userId) {
  return WHITELIST.includes(userId);
}
