import { FastifyReply, FastifyRequest } from "fastify";
import { makeSearchPetByIdService } from "@/services/factories/makeSearchPetByIdService";
import { z } from "zod";
import { PetNotFound } from "@/services/errors/PetUndefined";


export const searchPetById = async (request: FastifyRequest, reply: FastifyReply) => {
    const petIdParamSchema = z.object({
        id: z.uuid(),
    });

    const { id } = petIdParamSchema.parse(request.params);

    try {
        const searchPetByIdService = makeSearchPetByIdService();

        const { pet } = await searchPetByIdService.execute({
            id
        })

        return reply.status(200).send(
            pet
        );

    } catch (error) {
        if (error instanceof PetNotFound) {
            return reply.status(404).send({
                message: error.message,
            })
        }
    }
}