// src/common/logger/app.logger.ts
import { Logger } from '@nestjs/common';

export class AppLogger {
  private static logger = new Logger('APP');

  private static isConsoleEnabled(): boolean {
    return process.env.CONSOLE_ENABLED === 'true';
  }

  static log(message: string, context?: string) {
    // if (this.isConsoleEnabled()) 
      this.logger.log(message, context);
  }

  static error(message: string, trace?: string, context?: string) {
    if (this.isConsoleEnabled()) this.logger.error(message, trace, context);
  }

  static warn(message: string, context?: string) {
    if (this.isConsoleEnabled()) this.logger.warn(message, context);
  }

  static debug(message: string, context?: string) {
    if (this.isConsoleEnabled()) this.logger.debug(message, context);
  }

  static verbose(message: string, context?: string) {
    if (this.isConsoleEnabled()) this.logger.verbose(message, context);
  }
}
