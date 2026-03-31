import { Org } from "generated/prisma"
import bcrypt from "node_modules/bcryptjs"
import { InvalidCredentialsError } from "./errors/invalidCredentialsError"
import { IOrgsRepository } from "@/repositories/interfaceOrgRepository"

interface authenticateOrgServiceRequest {
    email: string
    password: string
}

interface authenticateOrgServiceResponse {
    org: Org
}

export class AuthenticateOrgService {
    constructor(private orgsRepository: IOrgsRepository) { }

    async execute({
        email,
        password,
    }: authenticateOrgServiceRequest): Promise<authenticateOrgServiceResponse> {
        const org = await this.orgsRepository.findByEmail(email)

        if (!org) {
            throw new InvalidCredentialsError()
        }

        const doesPasswordMatches = await bcrypt.compare(password, org.password_hash)

        if (!doesPasswordMatches) {
            throw new InvalidCredentialsError()
        }

        return {
            org,
        }
    }
}