import { Prisma } from "generated/prisma";
import { prisma } from "@/lib/prisma";
import { IPetsRepository } from "../interfacePetRepository";

export class PrismaPetRepository implements IPetsRepository {
    async create(data: Prisma.PetUncheckedCreateInput) {
        const pet = await prisma.pet.create({
            data
        })

        return pet
    }

    async findByCity(city: string) {
        const pets = await prisma.pet.findMany({
            where: {
                org: {
                    city: {
                        equals: city
                    }
                }
            }
        })
        return pets;
    }

    async findPetFilterByCharacteristics(petFilter: Prisma.PetWhereInput) {
        const pet = await prisma.pet.findMany({
            where: petFilter
        })
        return pet;
    }
}