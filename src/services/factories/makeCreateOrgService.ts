import { PrismaCreateOrgRepository } from "@/repositories/prisma/OrgRepository"
import { CreateOrgService } from "../createOrg"

export function makeCreateOrgService() {
    const prismaCreateOrgRepository = new PrismaCreateOrgRepository()
    const createOrgService = new CreateOrgService(prismaCreateOrgRepository)

    return createOrgService
}