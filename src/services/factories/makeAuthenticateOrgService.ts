import { PrismaCreateOrgRepository } from "@/repositories/prisma/OrgRepository"
import { AuthenticateOrgService } from "../authenticateOrg"

export function makeAuthenticateOrgService() {
    const prismaCreateOrgRepository = new PrismaCreateOrgRepository()
    const authenticateOrgService = new AuthenticateOrgService(prismaCreateOrgRepository)

    return authenticateOrgService
}