import { FastifyInstance } from "fastify/types/instance";
import { createOrg } from "./create";
import { authenticateOrg } from "./authenticate";

export async function orgRoutes(app: FastifyInstance) {
    app.post('/orgs', createOrg);
    app.post('/orgs/authenticate', authenticateOrg);
}