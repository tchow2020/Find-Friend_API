import { Org, Prisma } from "generated/prisma";

export interface IOrgsRepository {
    create: (data: Prisma.OrgCreateInput) => Promise<Org>
    findByEmail: (email: string) => Promise<Org | null>
    findById: (id: string) => Promise<Org | null>
}