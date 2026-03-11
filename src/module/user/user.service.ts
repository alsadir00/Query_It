import { UserRepository } from "./user.repository";
import { HashingService } from "../../common/hashing.service";
import { TokenService } from "../../common/token.service";
import { LoginDTO, RegisterDTO } from "./user.validation";
import { hash } from "node:crypto";
import { id, th } from "zod/locales";



export class UserService {
    private userRepo = new UserRepository()
    private hashing = new HashingService()
    private token = new TokenService()


    // register user object
    async register(data: RegisterDTO){
        const existing = await this.userRepo.findUserByEmail(data.email)

        if(existing) throw new Error("Email already registered")

        const hashedPassword =await this.hashing.hashPassword(data.password)
        const user = await this.userRepo.createUser({...data, password: hashedPassword})

        return {
            id: user.id,
            email: user.email,
            fname: user.fname,
            lname: user.lname
        }
    }

    // login user object
    async login(data: LoginDTO) {
        const user = await this.userRepo.findUserByEmail(data.email)
        if (!user) throw new Error("Invalid credentials")
        if (user.status !== "ACTIVE") throw new Error(`Cannot login, status: ${user.status}`)

        const isMatch = await this.hashing.comparePassword(data.password, user.password)
        if (!isMatch) throw new Error("Invalid credentials")

        const accessToken = this.token.generateAccessToken(user.id)
        return { user: { id: user.id, email: user.email, name: user.name }, accessToken }
    }

}