import { verifyJwt } from "@/http/middlewares/verifyJWT";
import { FastifyInstance } from "fastify/types/instance";
import { createPet } from "./create";
import { filterPet } from "./filter";
import { searchPetByCity } from "./searchPetByCity";

export async function PetRoutes(app: FastifyInstance) {
    app.addHook('onRequest', verifyJwt)

    app.post('/pet/:org/create', createPet);
    app.get('/pet/:city/search', searchPetByCity);
    app.post('/pet/filter', filterPet);
}