import { Controller, Get, Param } from "@nestjs/common";

const PRODUCTS = [
  { id: 1, name: "Chaussettes Soleil", price: 12.9 },
  { id: 2, name: "Chaussettes Océan", price: 12.9 },
  { id: 3, name: "Pack Mix", price: 34.9 },
];

@Controller("products")
export class ProductsController {
    @Get()
    list() {
        return PRODUCTS;
    }

    @Get(":id")
    get(@Param("id") id: string) {
        return PRODUCTS.find(p => p.id === Number(id)) || { error: "Not found" };
    }
}
