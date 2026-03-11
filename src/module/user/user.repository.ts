
import { prisma } from "../../core/db/db";



export class UserRepository {

    //  create user
    async createUser(data: {email: string, fname: string , lname: string , password: string}){
        return await prisma.user.create({
            data: {
                email: data.email,
                fname: data.fname,
                lname: data.lname,
                password : data.password
            }
        })
    }

    // find user by email
    async findUserByEmail(email: string){
        return await prisma.user.findUnique({
            where: {email},
            select : {
                email: true,
                id: true,
                fname: true,
                lname: true,
                status: true,
                createdAt: true,
            }
        })
    }

    // find user by id
    async findUserById(id: string){
        return await prisma.user.findUnique({
            where: {
                id
            }
        })
    }

    async updateUser(id: string, data : Partial<{status : string, departmentId: string}> ){
        return await prisma.user.update({where : {id}, data})
    }

    async allUsers(params: {status?: string; skip:number; take: number; search?: string}){
        const {status , take, skip , search} = params;
        return await prisma.user.findMany({
            skip,
            take,
            where: {
                AND : [
                    status? {status} : {},
                    search? {OR : [{fname: {contains: search}}, {lname: {contains: search}}, {email: {contains: search}}]} : {},
                ]
            }
        })
    }


    async findUserByStatus(status: string){
        return await prisma.user.findMany({
            where: {
                status
            },
            select: {
                lname: true,
                fname: true,
                email: true,
            }
        })
    }

    async findUserByDepartment(departmentId: string){
        return await prisma.user.findMany({
            where: {departmentId},
            select: {
                lname: true,
                fname: true,
                email: true,
            }
        })
    }


    async ActiveUsersInDepartment(departmentId: string){
        return await prisma.user.findMany({
            where: {
                departmentId,
                status: "ACTIVE"
            },
            select: {
                lname: true,
                fname: true,
                email: true,
            }
        })
    }

    async searchUsers(keyword: string){
        return prisma.user.findMany({
            where: {
                OR: [
                    {email : {contains: keyword, mode: "insensitive"}},
                    {fname : {contains: keyword, mode: "insensitive"}},
                    {lname : {contains: keyword, mode: "insensitive"}},
                ]
            }
        })
    }

    async paginateUser(page: number, limit: number){

        const skip = (page - 1) * limit
        return await prisma.user.findMany({
            skip: skip,
            take: limit,
            orderBy: {
                createdAt: "desc"
            }
        })
    }


     async paginateUserWithCount(page: number, limit: number){
        const skip = (page - 1) * limit

        const [users, total] = await prisma.$transaction([
            prisma.user.findMany({
                skip: skip,
                take: limit,
            }),
            prisma.user.count()
        ])

        return {
            users, total
        }
     }

    async countAllUsers(){
        return prisma.user.count()
    }


     async countUserByStatus(){
        return prisma.user.groupBY({
            by: ["status"],
            _count: true
        })
    }

    async latestUsers(limit = 5) {
        return prisma.user.findMany({
            take: limit,
            orderBy: {
            createdAt: "desc"
            }
        })
    }

    async usersRegisteredThisWeek() {
        const start = new Date()
        start.setDate(start.getDate() - 7)

        return prisma.user.findMany({
            where: {
                createdAt: {
                    gte: start
                }
            }
        })
    }

    async softDelete(userId: string) {
        return prisma.user.update({
            where: { id: userId },
            data: { status: "SUSPENDED" }
        })
    }

}    