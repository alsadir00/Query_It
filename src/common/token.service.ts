import  jwt  from "jsonwebtoken";
import dotenv from "dotenv";


dotenv.config();




export class TokenService{
    generateAccessToken(userId: string){
        return jwt.sign({userId}, process.env.JWT_ACCESS_SECRET!, {expiresIn: process.env.ACCESS_TOKEN_EXPIRES_IN as jwt.SignOptions["expiresIn"]})
    }

    verifyAccessToken(token: string){
        return jwt.verify(token, process.env.JWT_ACCESS_SECRET!)
    }
}