import { Pet } from "generated/prisma"
import { IPetsRepository } from "@/repositories/interfacePetRepository"
import { IOrgsRepository } from "@/repositories/interfaceOrgRepository"
import { ResourceNotFoundError } from "./errors/resourceNotFoundError"

interface createPetServiceRequest {
    orgId: string
    name: string
    about: string
    age: string
    size: string
    energyLevel: string
    independenceLevel: string
    ambitent: string
    images: string[]
}

interface createPetServiceResponse {
    pet: Pet
}

export class CreatePetService {
    constructor(
        private petsRepository: IPetsRepository,
        private orgsRepository: IOrgsRepository) { }

    async execute({
        orgId,
        name,
        about,
        age,
        size,
        energyLevel,
        independenceLevel,
        ambitent,
        images,
    }: createPetServiceRequest): Promise<createPetServiceResponse> {
        const org = await this.orgsRepository.findById(orgId)

        if (!org) {
            throw new ResourceNotFoundError()
        }

        const pet = await this.petsRepository.create({
            org: { connect: { id: org.id } },
            name,
            about,
            age,
            size,
            energyLevel,
            independenceLevel,
            ambitent,
            images,

        })


        return { pet }
    }
}