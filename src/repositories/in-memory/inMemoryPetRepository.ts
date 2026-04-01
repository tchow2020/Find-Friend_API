import { Prisma, Pet } from "generated/prisma";
import { randomUUID } from "node:crypto";
import { IPetsRepository } from "../interfacePetRepository";
import { InMemoryOrgsRepository } from "./inMemoryOrgRepository";

export class InMemoryPetsRepository implements IPetsRepository {
    public items: Pet[] = [];
    constructor(private orgsRepository: InMemoryOrgsRepository) { }

    async create(data: Prisma.PetUncheckedCreateInput) {
        const now = new Date();
        const pet = {
            id: randomUUID(),
            name: data.name,
            about: data.about,
            age: data.age,
            size: data.size,
            energyLevel: data.energyLevel,
            independenceLevel: data.independenceLevel,
            ambitent: data.ambitent,
            images: (data.images as string[]) || [],
            orgId: data.orgId,
            createdAt: now,
            updatedAt: now,
        };

        this.items.push(pet);

        return pet;
    }

    async findByCity(city: string) {
        const orgsInCity = this.orgsRepository.items.filter(org => org.city === city)

        const pets = this.items.filter(pet => orgsInCity.some(org => org.id === pet.orgId));

        return pets;
    }

    async findPetFilterByCharacteristics(petFilter: Prisma.PetWhereInput) {
        const pets = this.items.filter(pet => {
            if (petFilter.name && pet.name !== petFilter.name) return false;
            if (petFilter.age && pet.age !== petFilter.age) return false;
            if (petFilter.size && pet.size !== petFilter.size) return false;
            if (petFilter.energyLevel && pet.energyLevel !== petFilter.energyLevel) return false;
            if (petFilter.independenceLevel && pet.independenceLevel !== petFilter.independenceLevel) return false;
            if (petFilter.ambitent && pet.ambitent !== petFilter.ambitent) return false;
            return true;
        });
        return pets;
    }

    async findById(id: string) {
        const pet = this.items.find(pet => pet.id === id);
        return pet || null;
    }

}
