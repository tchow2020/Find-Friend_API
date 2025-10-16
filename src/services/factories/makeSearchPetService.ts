import { PrismaPetRepository } from "@/repositories/prisma/PetRepository"
import { SearchPetService } from "../searchPet"

export function makeSearchPetService() {
    const prismaPetRepository = new PrismaPetRepository()
    const searchPetService = new SearchPetService(prismaPetRepository)

    return searchPetService
}