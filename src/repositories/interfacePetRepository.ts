import { Pet, Prisma } from "generated/prisma";

export interface IPetsRepository {
    create: (data: Prisma.PetCreateInput) => Promise<Pet>
    findByCity: (city: string) => Promise<Pet[] | null>
}