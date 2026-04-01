import { PrismaPetRepository } from "@/repositories/prisma/PetRepository";
import { SearchPetByIdService } from "../searchPetByIdService";

export function makeSearchPetByIdService() {
    const prismaPetRepository = new PrismaPetRepository()
    const searchPetByIdService = new SearchPetByIdService(prismaPetRepository)

    return searchPetByIdService
}