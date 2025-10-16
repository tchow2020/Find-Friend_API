import { PrismaCreatePetRepository } from "@/repositories/prisma/PetRepository"
import { CreatePetService } from "../createPet"
import { PrismaCreateOrgRepository } from "@/repositories/prisma/OrgRepository"

export function makeCreatePetService() {
    const prismaCreatePetRepository = new PrismaCreatePetRepository()
    const prismaCreateOrgRepository = new PrismaCreateOrgRepository()
    const createPetService = new CreatePetService(prismaCreatePetRepository, prismaCreateOrgRepository)

    return createPetService
}