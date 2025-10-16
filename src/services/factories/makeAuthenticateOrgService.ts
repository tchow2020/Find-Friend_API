import { PrismaOrgRepository } from "@/repositories/prisma/OrgRepository"
import { AuthenticateOrgService } from "../authenticateOrg"

export function makeAuthenticateOrgService() {
    const prismaOrgRepository = new PrismaOrgRepository()
    const authenticateOrgService = new AuthenticateOrgService(prismaOrgRepository)

    return authenticateOrgService
}