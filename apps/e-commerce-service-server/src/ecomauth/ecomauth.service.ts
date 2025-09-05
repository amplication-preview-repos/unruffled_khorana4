import { Injectable } from "@nestjs/common";
import { UserRegistrationInput } from "../eComAuth/UserRegistrationInput";
import { UserRegistrationOutput } from "../eComAuth/UserRegistrationOutput";
import { UserLoginInput } from "../eComAuth/UserLoginInput";
import { UserLoginOutput } from "../eComAuth/UserLoginOutput";

@Injectable()
export class EComAuthService {
  constructor() {}
  async CreateUserRegister(args: UserRegistrationInput): Promise<UserRegistrationOutput> {
    throw new Error("Not implemented");
  }
  async Login(args: UserLoginInput): Promise<UserLoginOutput> {
    throw new Error("Not implemented");
  }
}
