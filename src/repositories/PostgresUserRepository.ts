//IMPORTAÇÕES BANCO DE DADOS E REPOSITÓRIO
import prisma from = "../config/dbConnectPostgres.js";
import type { createUserDTO, IUserRepository, UserData } from "./IUserRepository.js";

//IMPORTAÇÕES ENTIDADE
export class PostgresUserRepository implements IUserRepository {

    async findByEmail(email: string): Promise<UserData | null> {
        const user = await prisma.user.findUnique({
            where: { email },
        });
        return user;
    }

    async create(data: createUserDTO): Promise<UserData> {
        const user = await prisma.user.create({
            data: {
                name: data.name,
                email: data.email,
                password: data.password,
            },
        });
        return user;
    }
}