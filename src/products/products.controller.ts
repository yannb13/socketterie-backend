import { Controller, Get, Param } from "@nestjs/common";

const PRODUCTS = [
    {
        id: 1,
        name: "Chaussettes dépareillées — Soleil",
        price: 12.9,
        description: "Couleurs chaudes, vibe estivale. Confort au quotidien.",
        image: "/products/img-chaussettes.png",
        tag: "Nouveauté",
    },
    {
        id: 2,
        name: "Chaussettes dépareillées — Océan",
        price: 12.9,
        description: "Bleus profonds, esprit bord de mer. Douces et résistantes.",
        image: "/products/img-chaussettes.png",
        tag: "Best-seller",
    },
    {
        id: 3,
        name: "Pack 3 paires — Mix",
        price: 34.9,
        description: "Un mix de styles pour varier toute la semaine.",
        image: "/products/img-chaussettes.png",
        tag: "Économie",
    },
];

@Controller("products")
export class ProductsController {
    @Get()
    list() {
        return PRODUCTS;
    }

    @Get(":id")
    get(@Param("id") id: string) {
        const p = PRODUCTS.find((x) => x.id === Number(id));
        return p ?? { error: "NOT_FOUND" };
    }
}
