import { isObject, isString } from '@nestjs/common/utils/shared.utils';

export class WsException extends Error {
  constructor(private readonly error: string | object) {
    super();
    this.initMessage();
  }

  public initMessage() {
    if (isString(this.error)) {
        } else if (
      isObject(this.error) &&
      isString((this.error as Record<string, any>).message)
    ) {
        } else if (this.constructor) {
        }
  }

  public getError(): string | object {
    return this.error;
  }
}
