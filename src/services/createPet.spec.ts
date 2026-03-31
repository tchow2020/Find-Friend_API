import { beforeEach, describe, expect, it } from "vitest";
import { InMemoryPetsRepository } from "@/repositories/in-memory/inMemoryPetRepository";
import { CreatePetService } from "./createPet";
import { InMemoryOrgsRepository } from "@/repositories/in-memory/inMemoryOrgRepository";
import { ResourceNotFoundError } from "./errors/resourceNotFoundError";

let IPetRepository: InMemoryPetsRepository
let IOrgsRepository: InMemoryOrgsRepository
let createPetService: CreatePetService

describe('Create Pet', () => {
    beforeEach(() => {
        IPetRepository = new InMemoryPetsRepository()
        IOrgsRepository = new InMemoryOrgsRepository()
        createPetService = new CreatePetService(IPetRepository, IOrgsRepository)
    })

    it('should be able to create a pet in an organization', async () => {
        const org = await IOrgsRepository.create({
            name: "Mark 1",
            email: "mark1@outlook.com",
            password_hash: "123456",
            cep: "12345678",
            address: "Street Mark 1, 123",
            whatsapp: "11999999999",
            city: "Maceió",
        })

        const { pet } = await createPetService.execute({
            name: "Skoll",
            about: "Salsicha safado",
            age: "Adulto",
            size: "Pequeno",
            energyLevel: "Média",
            independenceLevel: "Baixo(precisa de companhia sempre!)",
            ambitent: "Ambiente amplo",
            images: ['foto 1', 'foto 2'],
            org: org.id,
        })

        expect(pet.id).toEqual(expect.any(String))
    })

    it('should not be able to create pet if organization does not exist', async () => {
        await IOrgsRepository.create({
            id: 'org-1',
            name: "Mark 1",
            email: "mark1@outlook.com",
            password_hash: "123456",
            cep: "12345678",
            address: "Street Mark 1, 123",
            whatsapp: "11999999999",
            city: "Maceió",
        })

        await expect(() =>
            createPetService.execute({
                org: 'org-2',
                name: "Skoll",
                about: "Salsicha safado",
                age: "Adulto",
                size: "Pequeno",
                energyLevel: "Média",
                independenceLevel: "Baixo(precisa de companhia sempre!)",
                ambitent: "Ambiente amplo",
                images: ['foto 1', 'foto 2'],
            })
        ).rejects.toBeInstanceOf(ResourceNotFoundError)
    })
})


