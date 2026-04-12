import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from "morgan";
import dotenv from 'dotenv';


import router from './api/routers/router';

dotenv.config();

const app = express()






app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(cors())
app.use(helmet())
app.use(morgan("dev"))


app.get("/", (req, res) => {
  res.json({
    message: "API is running"
  })
})


app.use("/api", router)

app.use((err: any, req: any, res: any, next: any) => {
  console.error(err)

  res.status(err.status || 500).json({
    message: err.message || "Internal Server Error"
  })
})

const PORT = process.env.PORT || 5000

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`)
})
