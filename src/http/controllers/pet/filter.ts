import { ResourceNotFoundError } from "@/services/errors/resourceNotFoundError";
import { makeFilterPetService } from "@/services/factories/makeFilterPetService";
import { FastifyReply, FastifyRequest } from "fastify";
import { z } from "zod";

export const filterPet = async (request: FastifyRequest, reply: FastifyReply) => {
    const petBodySchema = z.object({
        name: z.string().optional().transform((value) => {
            if (!value || value.trim().length === 0) return undefined;
            return value.trim();
        }),
        about: z.string().optional().transform((value) => {
            if (!value || value.trim().length === 0) return undefined;
            return value.trim();
        }),
        age: z.string().optional().transform((value) => {
            if (!value || value.trim().length === 0) return undefined;
            return value.trim();
        }),
        size: z.string().optional().transform((value) => {
            if (!value || value.trim().length === 0) return undefined;
            return value.trim();
        }),
        energyLevel: z.string().optional().transform((value) => {
            if (!value || value.trim().length === 0) return undefined;
            return value.trim();
        }),
        independenceLevel: z.string().optional().transform((value) => {
            if (!value || value.trim().length === 0) return undefined;
            return value.trim();
        }),
        ambitent: z.string().optional().transform((value) => {
            if (!value || value.trim().length === 0) return undefined;
            return value.trim();
        }),
    }).refine((data) => Object.values(data).some((value) => value !== undefined), {
        message: 'At least one filter field must be provided.',
    });

    const data = petBodySchema.parse(request.body);

    const filterData = Object.entries(data).reduce((acc, [key, value]) => {
        if (value !== undefined) {
            return { ...acc, [key]: value };
        }

        return acc;
    }, {} as Record<string, string>);

    try {
        const filterPetService = makeFilterPetService();

        const { pets } = await filterPetService.execute({
            data: filterData
        });

        return reply.status(200).send(pets);
    } catch (error) {
        if (error instanceof ResourceNotFoundError) {
            return reply.status(400).send({
                message: error.message,
            });
        }
        throw error;
    }
}
