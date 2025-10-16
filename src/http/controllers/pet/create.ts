import { OrgAlreadyExistsError } from "@/services/errors/orgAlreadyExistsError";
import { makeCreatePetService } from "@/services/factories/makeCreatePetService";
import { FastifyReply, FastifyRequest } from "fastify";
import { z } from "zod";

export const createPet = async (request: FastifyRequest, reply: FastifyReply) => {
    const orgParamSchema = z.object({
        orgId: z.uuid(),
    })

    const petBodySchema = z.object({
        name: z.string(),
        about: z.string(),
        age: z.string(),
        size: z.string(),
        energyLevel: z.string(),
        independenceLevel: z.string(),
        ambitent: z.string(),
        images: z.array(z.string())
    });

    const { orgId } = orgParamSchema.parse(request.params);
    const { name, about, age, size, energyLevel, independenceLevel, ambitent, images } = petBodySchema.parse(request.body);

    try {
        const createPetService = makeCreatePetService();

        await createPetService.execute({
            orgId, name, about, age, size, energyLevel, independenceLevel, ambitent, images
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