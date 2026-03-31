import { IPetsRepository } from "@/repositories/interfacePetRepository"
import { Pet } from "generated/prisma"
import { ResourceNotFoundError } from "./errors/resourceNotFoundError"

interface filterPetServiceRequest {
    data: Partial<{
        name: string;
        about: string;
        age: string;
        size: string;
        energyLevel: string;
        independenceLevel: string;
        ambitent: string;
    }>
}

interface filterPetServiceResponse {
    pets: Pet[]
}

export class FilterPetService {
    constructor(
        private petsRepository: IPetsRepository,
    ) { }

    async execute({
        data
    }: filterPetServiceRequest): Promise<filterPetServiceResponse> {

        const pets = await this.petsRepository.findPetFilterByCharacteristics(data)

        if (!pets || pets.length === 0) {
            throw new ResourceNotFoundError()
        }

        return { pets }
    }
}