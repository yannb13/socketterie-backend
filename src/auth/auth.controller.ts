import { Controller, Post, Body } from "@nestjs/common";

@Controller("auth")
export class AuthController {
    @Post("login")
    login(@Body() body: any) {
        return {
            token: "fake-jwt",
            user: body.email,
            role: "client"
        };
    }
}
