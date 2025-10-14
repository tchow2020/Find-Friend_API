import { Org } from "generated/prisma"
import bcrypt from "node_modules/bcryptjs"
import { OrgAlreadyExistsError } from "./errors/orgAlreadyExistsError"
import { IOrgsRepository } from "@/repositories/interfaceOrgRepository"

interface createOrgServiceRequest {
    name: string
    email: string
    password: string
    cep: string
    address: string
    whatsapp: string
    city: string
}

interface createOrgServiceResponse {
    org: Org
}

export class CreateOrgService {
    constructor(private orgsRepository: IOrgsRepository) { }

    async execute({
        name,
        email,
        password,
        cep,
        address,
        whatsapp,
        city
    }: createOrgServiceRequest): Promise<createOrgServiceResponse> {
        const password_hash = await bcrypt.hash(password, 6)

        const orgWithSameEmail = await this.orgsRepository.findByEmail(email)

        if (orgWithSameEmail) {
            throw new OrgAlreadyExistsError()
        }

        const org = await this.orgsRepository.create({
            name,
            email,
            password_hash,
            cep,
            address,
            whatsapp,
            city
        })

        return { org }
    }
}