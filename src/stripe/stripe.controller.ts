import { Controller, Post, Body } from "@nestjs/common";

@Controller("stripe")
export class StripeController {
    @Post("webhook")
    webhook(@Body() body: any) {
        return { received: true, body };
    }
}
