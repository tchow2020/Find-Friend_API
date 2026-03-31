import { Pet } from "generated/prisma"
import { IPetsRepository } from "@/repositories/interfacePetRepository"
import { noHavePetsAvailableInThisCityError } from "./errors/noHavePetsAvailableInThisCityError"

interface searchPetServiceRequest {
    city: string
}

interface searchPetServiceResponse {
    pets: Pet[]
}

export class SearchPetService {
    constructor(
        private petsRepository: IPetsRepository,
    ) { }

    async execute({
        city
    }: searchPetServiceRequest): Promise<searchPetServiceResponse> {
        const pets = await this.petsRepository.findByCity(city)

        if (!pets || pets.length === 0) {
            throw new noHavePetsAvailableInThisCityError()
        }

        return { pets }
    }
}