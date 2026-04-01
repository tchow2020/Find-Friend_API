import { Pet } from "generated/prisma"
import { IPetsRepository } from "@/repositories/interfacePetRepository"
import { PetNotFound } from "./errors/PetUndefined"

interface searchPetByIdServiceRequest {
    id: string;
}

interface searchPetByIdServiceResponse {
    pet: Pet
}

export class SearchPetByIdService {
    constructor(
        private petsRepository: IPetsRepository,
    ) { }

    async execute({
        id
    }: searchPetByIdServiceRequest): Promise<searchPetByIdServiceResponse> {
        const pet = await this.petsRepository.findById(id)

        if (!pet) {
            throw new PetNotFound()
        }

        return { pet }
    }
}