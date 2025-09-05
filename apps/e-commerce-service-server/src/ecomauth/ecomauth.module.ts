import { Module } from "@nestjs/common";
import { EComAuthService } from "./ecomauth.service";
import { EComAuthController } from "./ecomauth.controller";
import { EComAuthResolver } from "./ecomauth.resolver";

@Module({
  controllers: [EComAuthController],
  providers: [EComAuthService, EComAuthResolver],
  exports: [EComAuthService],
})
export class EComAuthModule {}
