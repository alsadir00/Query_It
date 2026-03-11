import { Router } from "express";
import { UserController } from "./user.controller";
import { registerUserSchema, loginUserSchema } from "./user.validation";



const userRoutes = Router();
const userController = new UserController();


userRoutes.post("/register", async (req, res) => {
    try {
        const validated = registerUserSchema.parse(req.body)
        const result = await userController.register(req, res)
    } catch (e: any) {
        res.status(400).json({ message: e.message })
    }
})

userRoutes.post("/login", async (req, res) => {
    try {
        const validated = loginUserSchema.parse(req.body)
        const result = await userController.register(req, res)
    } catch (e: any) {
        res.status(400).json({ message: e.message })
    }
})




export default userRoutes;