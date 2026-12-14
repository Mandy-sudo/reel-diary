// env.js: is the site running in development?
//
// VITE FEATURE: import.meta.env.DEV
// Vite sets this to true during `npm run dev` and false in `npm run build`.
// We use it to show "to fill in" reminders only while you're developing.

export const isDev = import.meta.env.DEV
