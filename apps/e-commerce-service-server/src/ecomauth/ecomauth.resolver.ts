import * as graphql from "@nestjs/graphql";
import { UserRegistrationInput } from "../eComAuth/UserRegistrationInput";
import { UserRegistrationOutput } from "../eComAuth/UserRegistrationOutput";
import { UserLoginInput } from "../eComAuth/UserLoginInput";
import { UserLoginOutput } from "../eComAuth/UserLoginOutput";
import { EComAuthService } from "./ecomauth.service";

export class EComAuthResolver {
  constructor(protected readonly service: EComAuthService) {}

  @graphql.Mutation(() => UserRegistrationOutput)
  async CreateUserRegister(
    @graphql.Args()
    args: UserRegistrationInput
  ): Promise<UserRegistrationOutput> {
    return this.service.CreateUserRegister(args);
  }

  @graphql.Mutation(() => UserLoginOutput)
  async Login(
    @graphql.Args()
    args: UserLoginInput
  ): Promise<UserLoginOutput> {
    return this.service.Login(args);
  }
}
