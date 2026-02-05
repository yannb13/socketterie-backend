import { Controller, Get, Post, Body } from "@nestjs/common";

let ORDERS: any[] = [];

@Controller("orders")
export class OrdersController {
    @Get()
    list() {
        return ORDERS;
    }

    @Post()
    create(@Body() body: any) {
        const order = {
            id: Date.now(),
            ...body,
            status: "pending"
        };
        ORDERS.push(order);
        return order;
    }
}
