import { FastifyInstance } from "fastify/types/instance";
import { createOrgController } from "./create";


export async function orgRoutes(app: FastifyInstance) {

    app.post('/orgs', createOrgController);
}