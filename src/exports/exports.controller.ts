import { Controller, Get, Header } from "@nestjs/common";

@Controller("exports")
export class ExportsController {
    @Get("orders.csv")
    @Header("Content-Type", "text/csv")
    orders() {
        return "id,total\n1,34.9\n2,12.9";
    }
}
