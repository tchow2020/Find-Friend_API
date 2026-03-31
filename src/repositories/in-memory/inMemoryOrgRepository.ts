import { Prisma, Org } from "generated/prisma";
import { randomUUID } from "node:crypto";
import { IOrgsRepository } from "../interfaceOrgRepository";

export class InMemoryOrgsRepository implements IOrgsRepository {
    public items: Org[] = [];

    async create(data: Prisma.OrgCreateInput) {
        const now = new Date();
        const org = {
            id: randomUUID(),
            name: data.name,
            email: data.email,
            password_hash: data.password_hash,
            cep: data.cep,
            address: data.address,
            whatsapp: data.whatsapp,
            city: data.city,
            createdAt: now,
            updatedAt: now,
        };

        this.items.push(org);

        return org;
    }

    async findByEmail(email: string) {
        const org = this.items.find(item => item.email === email);

        if (!org) {
            return null;
        }
        return org;
    }

    async findById(id: string) {
        const org = this.items.find(item => item.id === id);

        if (!org) {
            return null;
        }
        return org;
    }
}
