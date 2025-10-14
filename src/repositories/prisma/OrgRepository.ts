import { Prisma } from "generated/prisma";
import { prisma } from "@/lib/prisma";
import { IOrgsRepository } from "../interfaceOrgRepository";


export class PrismaCreateOrgRepository implements IOrgsRepository {
    async create(data: Prisma.OrgCreateInput) {
        const org = await prisma.org.create({
            data
        })

        return org
    }

    async findByEmail(email: string) {
        const org = await prisma.org.findUnique({
            where: { email }
        })

        return org;
    }
}