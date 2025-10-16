import { FastifyInstance } from "fastify/types/instance";
import { createPet } from "./create";
import { verifyJwt } from "@/http/middlewares/verifyJWT";
import { searchPetByCity } from "./searchPetByCity";

export async function PetRoutes(app: FastifyInstance) {
    app.addHook('onRequest', verifyJwt)

    app.post('/pet/:orgId/create', createPet);
    app.get('/pet/:city/search', searchPetByCity);
}