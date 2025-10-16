import { PrismaOrgRepository } from "@/repositories/prisma/OrgRepository"
import { CreateOrgService } from "../createOrg"

export function makeCreateOrgService() {
    const prismaOrgRepository = new PrismaOrgRepository()
    const createOrgService = new CreateOrgService(prismaOrgRepository)

    return createOrgService
}