import { beforeEach, describe, expect, it } from "vitest";
import { InMemoryPetsRepository } from "@/repositories/in-memory/inMemoryPetRepository";
import { InMemoryOrgsRepository } from "@/repositories/in-memory/inMemoryOrgRepository";
import { ResourceNotFoundError } from "./errors/resourceNotFoundError";
import { FilterPetService } from "./filterPet";


let IPetRepository: InMemoryPetsRepository
let IOrgsRepository: InMemoryOrgsRepository
let filterPetService: FilterPetService


describe('Filter Pet by characteristics', () => {
    beforeEach(() => {
        IOrgsRepository = new InMemoryOrgsRepository()
        IPetRepository = new InMemoryPetsRepository(IOrgsRepository)
        filterPetService = new FilterPetService(IPetRepository)
    })

    it('should be able to filter Pet by characteristics', async () => {
        const org = await IOrgsRepository.create({
            name: "Mark 1",
            email: "mark1@outlook.com",
            password_hash: "123456",
            cep: "12345678",
            address: "Street Mark 1, 123",
            whatsapp: "11999999999",
            city: "Maceió",
        })

        await IPetRepository.create({
            name: "Buddy",
            about: "Salsicha safado",
            age: "Adulto",
            size: "Pequeno",
            energyLevel: "Média",
            independenceLevel: "Baixo(precisa de companhia sempre!)",
            ambitent: "Ambiente amplo",
            images: ['foto 1', 'foto 2'],
            orgId: org.id,
        })

        const { pets } = await filterPetService.execute(
            {
                data: {
                    name: "Buddy",
                    about: "Salsicha safado",
                    age: "Adulto",
                }
            }
        )
        expect(pets[0]).toMatchObject({
            name: "Buddy",
            about: "Salsicha safado",
            age: "Adulto",
        })
    })

    it('should not be able to filter Pet if no pet matches the filter', async () => {
        const org = await IOrgsRepository.create({
            name: "Mark 1",
            email: "mark1@outlook.com",
            password_hash: "123456",
            cep: "12345678",
            address: "Street Mark 1, 123",
            whatsapp: "11999999999",
            city: "Maceió",
        })

        await IPetRepository.create({
            name: "Buddy",
            about: "Salsicha safado",
            age: "Adulto",
            size: "Pequeno",
            energyLevel: "Média",
            independenceLevel: "Baixo(precisa de companhia sempre!)",
            ambitent: "Ambiente amplo",
            images: ['foto 1', 'foto 2'],
            orgId: org.id,
        })

        await expect(
            filterPetService.execute({
                data: {
                    name: "Not Buddy",
                    about: "Não existe",
                    age: "Filhote",
                }
            })
        ).rejects.toBeInstanceOf(ResourceNotFoundError)
    })
})