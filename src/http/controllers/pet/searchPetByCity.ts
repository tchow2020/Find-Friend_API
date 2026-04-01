import { noHavePetsAvailableInThisCityError } from "@/services/errors/noHavePetsAvailableInThisCityError";
import { makeSearchPetService } from "@/services/factories/makeSearchPetService";
import { FastifyReply, FastifyRequest } from "fastify";
import { z } from "zod";

export const searchPetByCity = async (request: FastifyRequest, reply: FastifyReply) => {
    const cityBodySchema = z.object({
        city: z.string(),
    });

    const { city } = cityBodySchema.parse(request.params);

    try {
        const searchPetService = makeSearchPetService();

        const { pets } = await searchPetService.execute({
            city
        });

        return reply.status(201).send(
            pets
        );
    } catch (error) {
        if (error instanceof noHavePetsAvailableInThisCityError) {
            return reply.status(400).send({
                message: error.message,
            })
        }
        throw error
    }
}