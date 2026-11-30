export const logger = {
  info(message: string): void {
    console.log(`[API] ${new Date().toISOString()} ${message}`);
  },
  error(message: string): void {
    console.error(`[API ERROR] ${new Date().toISOString()} ${message}`);
  }
};