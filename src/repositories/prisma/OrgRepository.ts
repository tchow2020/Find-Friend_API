import { Prisma } from "generated/prisma";
import { prisma } from "@/lib/prisma";
import { IOrgsRepository } from "../interfaceOrgRepository";

export class PrismaOrgRepository implements IOrgsRepository {
    async create(data: Prisma.OrgCreateInput) {
        const org = await prisma.org.create({
            data
        })

        return org;
    }

    async findByEmail(email: string) {
        const org = await prisma.org.findUnique({
            where: { email }
        })

        return org;
    }

    async findById(orgId: string) {
        const org = await prisma.org.findFirst({
            where: {
                id: orgId
            }
        })
        return org;
    }
}