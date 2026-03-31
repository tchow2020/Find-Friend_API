import { InvalidCredentialsError } from "@/services/errors/invalidCredentialsError";
import { makeAuthenticateOrgService } from "@/services/factories/makeAuthenticateOrgService";
import { FastifyReply, FastifyRequest } from "fastify";
import { z } from "zod";

export const authenticateOrg = async (request: FastifyRequest, reply: FastifyReply) => {
    const orgBodySchema = z.object({
        email: z.email(),
        password: z.string(),
    });

    const { email, password } = orgBodySchema.parse(request.body);

    try {
        const authenticateOrgService = makeAuthenticateOrgService();

        const { org } = await authenticateOrgService.execute({
            email, password
        })

        const token = await reply.jwtSign({}, {
            sign: {
                sub: org.id,
                expiresIn: '24h'
            }
        })

        return reply.status(200).send({ token });
    } catch (error) {
        if (error instanceof InvalidCredentialsError) {
            return reply.status(400).send({
                message: error.message,
            })
        }
        throw error
    }
}