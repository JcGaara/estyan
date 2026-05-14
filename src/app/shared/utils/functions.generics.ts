import { JwtLibrary } from "src/app/shared/libraries/jwt.library";

export class FunctionsGeneric {

  static initialize() { /* document why this static method 'initialize' is empty */
  }

  public static getDecodedToken(token: string): any {
    if (!token) return;
    return JwtLibrary.instance.decode(token);
  }
}

FunctionsGeneric.initialize();
