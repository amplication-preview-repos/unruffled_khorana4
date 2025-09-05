import * as common from "@nestjs/common";
import * as swagger from "@nestjs/swagger";
import * as errors from "../errors";
import { EComAuthService } from "./ecomauth.service";
import { UserRegistrationInput } from "../eComAuth/UserRegistrationInput";
import { UserRegistrationOutput } from "../eComAuth/UserRegistrationOutput";
import { UserLoginInput } from "../eComAuth/UserLoginInput";
import { UserLoginOutput } from "../eComAuth/UserLoginOutput";

@swagger.ApiTags("eComAuths")
@common.Controller("eComAuths")
export class EComAuthController {
  constructor(protected readonly service: EComAuthService) {}

  @common.Post("/register")
  @swagger.ApiOkResponse({
    type: UserRegistrationOutput
  })
  @swagger.ApiNotFoundResponse({
    type: errors.NotFoundException
  })
  @swagger.ApiForbiddenResponse({
    type: errors.ForbiddenException
  })
  async CreateUserRegister(
    @common.Body()
    body: UserRegistrationInput
  ): Promise<UserRegistrationOutput> {
        return this.service.CreateUserRegister(body);
      }

  @common.Post("/login")
  @swagger.ApiOkResponse({
    type: UserLoginOutput
  })
  @swagger.ApiNotFoundResponse({
    type: errors.NotFoundException
  })
  @swagger.ApiForbiddenResponse({
    type: errors.ForbiddenException
  })
  async Login(
    @common.Body()
    body: UserLoginInput
  ): Promise<UserLoginOutput> {
        return this.service.Login(body);
      }
}
