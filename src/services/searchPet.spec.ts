import { beforeEach, describe, expect, it } from "vitest";
import { InMemoryPetsRepository } from "@/repositories/in-memory/inMemoryPetRepository";
import { InMemoryOrgsRepository } from "@/repositories/in-memory/inMemoryOrgRepository";
import { noHavePetsAvailableInThisCityError } from "./errors/noHavePetsAvailableInThisCityError";
import { SearchPetService } from "./searchPet";

let IPetRepository: InMemoryPetsRepository
let IOrgsRepository: InMemoryOrgsRepository
let searchPetService: SearchPetService

describe('Search Pet', () => {
    beforeEach(() => {
        IOrgsRepository = new InMemoryOrgsRepository()
        IPetRepository = new InMemoryPetsRepository(IOrgsRepository)
        searchPetService = new SearchPetService(IPetRepository)
    })

    it('should be able to search Pet by city', async () => {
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
            name: "Skoll",
            about: "Salsicha safado",
            age: "Adulto",
            size: "Pequeno",
            energyLevel: "Média",
            independenceLevel: "Baixo(precisa de companhia sempre!)",
            ambitent: "Ambiente amplo",
            images: ['foto 1', 'foto 2'],
            orgId: org.id,
        })

        const { pets } = await searchPetService.execute(
            {
                city: "Maceió"
            }
        )
        expect(pets[0]?.id).toEqual(expect.any(String))
    })

    it('should not be able to search Pet if city not exists or is empty', async () => {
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
            name: "Skoll",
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
            searchPetService.execute({
                city: "Marechal Deodoro",
            })
        ).rejects.toBeInstanceOf(noHavePetsAvailableInThisCityError)
    })
})


