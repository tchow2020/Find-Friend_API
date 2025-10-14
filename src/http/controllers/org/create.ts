import { OrgAlreadyExistsError } from "@/services/errors/orgAlreadyExistsError";
import { makeCreateOrgService } from "@/services/factories/makeCreateOrgService";
import { FastifyReply, FastifyRequest } from "fastify";
import { z } from "zod";

export const createOrg = async (request: FastifyRequest, reply: FastifyReply) => {
    const orgBodySchema = z.object({
        name: z.string(),
        email: z.email(),
        password: z.string(),
        cep: z.string().min(8).max(8),
        address: z.string(),
        whatsapp: z.string().min(11).max(11),
        city: z.string(),
    });

    const { name, email, password, cep, address, whatsapp, city } = orgBodySchema.parse(request.body);

    try {
        const createOrgService = makeCreateOrgService();

        await createOrgService.execute({
            name, email, password, cep, address, whatsapp, city
        })
    } catch (error) {
        if (error instanceof OrgAlreadyExistsError) {
            return reply.status(400).send({
                message: error.message,
            })
        }
        throw error
    }
    return reply.status(201).send();
}