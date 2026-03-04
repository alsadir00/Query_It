import z from "zod";


export const registerUserSchema = z.object({
    fname: z.string().min(2, "Name must be at least 2 characters long").max(20),
    lname: z.string().min(2, "There must be last name").max(20),
    email: z.string().email("Invalid email format"),
    password: z.string().min(6, "Password must be at least 6 characters long"),
})


export const loginUserSchema = z.object({
    email: z.string().email("Invalid email format"),
    password: z.string().min(6, "Password must be at least 6 characters long"),
})


export type RegisterDTO = z.infer<typeof registerUserSchema>;
export type LoginDTO = z.infer<typeof loginUserSchema>