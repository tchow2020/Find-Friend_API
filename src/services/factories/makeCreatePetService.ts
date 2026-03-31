import { PrismaPetRepository } from "@/repositories/prisma/PetRepository"
import { CreatePetService } from "../createPet"
import { PrismaOrgRepository } from "@/repositories/prisma/OrgRepository"

export function makeCreatePetService() {
    const prismaCreatePetRepository = new PrismaPetRepository()
    const prismaCreateOrgRepository = new PrismaOrgRepository()
    const createPetService = new CreatePetService(prismaCreatePetRepository, prismaCreateOrgRepository)

    return createPetService
}