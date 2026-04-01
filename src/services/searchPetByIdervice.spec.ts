import { beforeEach, describe, expect, it } from "vitest";
import { InMemoryPetsRepository } from "@/repositories/in-memory/inMemoryPetRepository";
import { InMemoryOrgsRepository } from "@/repositories/in-memory/inMemoryOrgRepository";
import { PetNotFound } from "./errors/PetUndefined";
import { SearchPetByIdService } from "./searchPetByIdService";

let IPetRepository: InMemoryPetsRepository;
let IOrgsRepository: InMemoryOrgsRepository;
let searchPetByIdService: SearchPetByIdService;

describe('Search Pet By Id', () => {
    beforeEach(() => {
        IOrgsRepository = new InMemoryOrgsRepository();
        IPetRepository = new InMemoryPetsRepository(IOrgsRepository);
        searchPetByIdService = new SearchPetByIdService(IPetRepository);
    });

    it('should be able to search Pet by Id', async () => {
        const org = await IOrgsRepository.create({
            name: "Mark 1",
            email: "mark1@outlook.com",
            password_hash: "123456",
            cep: "12345678",
            address: "Street Mark 1, 123",
            whatsapp: "11999999999",
            city: "Maceió",
        });

        const createdPet = await IPetRepository.create({
            name: "Skoll",
            about: "Salsicha safado",
            age: "Adulto",
            size: "Pequeno",
            energyLevel: "Média",
            independenceLevel: "Baixo(precisa de companhia sempre!)",
            ambitent: "Ambiente amplo",
            images: ['foto 1', 'foto 2'],
            orgId: org.id,
        });

        const { pet } = await searchPetByIdService.execute({
            id: createdPet.id,
        });

        expect(pet).toEqual(
            expect.objectContaining({
                id: createdPet.id,
                name: "Skoll",
                about: "Salsicha safado",
                age: "Adulto",
                size: "Pequeno",
                energyLevel: "Média",
                independenceLevel: "Baixo(precisa de companhia sempre!)",
                ambitent: "Ambiente amplo",
                images: ['foto 1', 'foto 2'],
            })
        );
    });

    it('should throw PetNotFound when the pet id does not exist', async () => {
        await expect(
            searchPetByIdService.execute({
                id: 'c0a80101-0000-0000-0000-000000000000',
            })
        ).rejects.toBeInstanceOf(PetNotFound);
    });
});