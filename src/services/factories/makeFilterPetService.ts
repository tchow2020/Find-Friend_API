import { PrismaPetRepository } from "@/repositories/prisma/PetRepository"
import { FilterPetService } from "../filterPet"

export function makeFilterPetService() {
    const prismaPetRepository = new PrismaPetRepository()
    const filterPetService = new FilterPetService(prismaPetRepository)

    return filterPetService
}