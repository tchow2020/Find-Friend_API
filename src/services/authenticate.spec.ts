import { beforeEach, describe, expect, it } from "vitest";
import { InMemoryOrgsRepository } from "@/repositories/in-memory/inMemoryOrgRepository";
import { hash } from "bcryptjs";
import { AuthenticateOrgService } from "./authenticateOrg";
import { InvalidCredentialsError } from "./errors/invalidCredentialsError";

let IOrgsRepository: InMemoryOrgsRepository
let authenticateOrgService: AuthenticateOrgService

describe('Create Org', () => {
    beforeEach(() => {
        IOrgsRepository = new InMemoryOrgsRepository()
        authenticateOrgService = new AuthenticateOrgService(IOrgsRepository)
    })

    it('should be able to authenticate a org', async () => {
        await IOrgsRepository.create({
            name: 'Mark 1',
            email: 'Mark1@outlook.com',
            password_hash: await hash('123456', 6),
            cep: '12345678',
            address: 'Street Mark 1, 123',
            whatsapp: '11999999999',
            city: 'Maceió'
        })

        const { org } = await authenticateOrgService.execute({
            email: 'Mark1@outlook.com',
            password: '123456'
        })
        expect(org.id).toEqual(expect.any(String))
    })

    it('should not be able to authenticate a org with wrong email', async () => {
        await IOrgsRepository.create({
            name: 'Mark 1',
            email: 'Mark1@outlook.com',
            password_hash: await hash('123456', 6),
            cep: '12345678',
            address: 'Street Mark 1, 123',
            whatsapp: '11999999999',
            city: 'Maceió'
        })

        const org = authenticateOrgService.execute({
            email: 'Mark2@outlook.com',
            password: '123456'
        })
        await expect(org).rejects.toBeInstanceOf(InvalidCredentialsError)
    })

    it('should not be able to authenticate a org with wrong password', async () => {
        await IOrgsRepository.create({
            name: 'Mark 1',
            email: 'Mark1@outlook.com',
            password_hash: await hash('123456', 6),
            cep: '12345678',
            address: 'Street Mark 1, 123',
            whatsapp: '11999999999',
            city: 'Maceió'
        })

        const org = authenticateOrgService.execute({
            email: 'Mark1@outlook.com',
            password: '123457'
        })
        await expect(org).rejects.toBeInstanceOf(InvalidCredentialsError)
    })
})