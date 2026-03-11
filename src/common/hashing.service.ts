import bcrypt from 'bcrypt';


export class HashingService {
    private saltRound = 15

    async hashPassword(password: string){
        return await bcrypt.hash(password, this.saltRound)
    }


    async comparePassword(password: string , hash: string){
        return await bcrypt.compare(password, hash)
    }
}