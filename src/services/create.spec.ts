import { beforeEach, describe, expect, it } from "vitest";
import { CreateOrgService } from "./createOrg";
import { InMemoryOrgsRepository } from "@/repositories/in-memory/inMemoryOrgRepository";
import { compare } from "bcryptjs";
import { OrgAlreadyExistsError } from "./errors/orgAlreadyExistsError";

let IOrgsRepository: InMemoryOrgsRepository
let createOrgService: CreateOrgService

describe('Create Org', () => {
    beforeEach(() => {
        IOrgsRepository = new InMemoryOrgsRepository()
        createOrgService = new CreateOrgService(IOrgsRepository)
    })

    it('should be able to create a new org', async () => {
        const { org } = await createOrgService.execute({
            name: 'Mark 1',
            email: 'Mark1@outlook.com',
            password: '123456',
            cep: '12345678',
            address: 'Street Mark 1, 123',
            whatsapp: '11999999999',
            city: 'Maceió'
        })
        expect(org.id).toEqual(expect.any(String))
    })

    it('should hash the org password upon creation', async () => {
        const { org } = await createOrgService.execute({
            name: 'Mark 1',
            email: 'Mark1@outlook.com',
            password: '123456',
            cep: '12345678',
            address: 'Street Mark 1, 123',
            whatsapp: '11999999999',
            city: 'Maceió'
        })

        const isPasswordCorrectlyHashed = await compare('123456', org.password_hash)

        expect(isPasswordCorrectlyHashed).toBe(true)
    })

    it('should not be able to create a new org with same email', async () => {
        await createOrgService.execute({
            name: 'Mark 1',
            email: 'Mark1@outlook.com',
            password: '123456',
            cep: '12345678',
            address: 'Street Mark 1, 123',
            whatsapp: '11999999999',
            city: 'Maceió'
        })

        await expect(() =>
            createOrgService.execute({
                name: 'Mark 1',
                email: 'Mark1@outlook.com',
                password: '123456',
                cep: '12345678',
                address: 'Street Mark 1, 123',
                whatsapp: '11999999999',
                city: 'Maceió'
            })
        ).rejects.toBeInstanceOf(OrgAlreadyExistsError)
    })
})