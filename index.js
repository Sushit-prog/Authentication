import express from 'express';
import dotenv from 'dotenv';
import { connectDB } from './config/db.js';
import session from 'express-session';
import userRoute from './routes/user.routes.js';


dotenv.config()
const app = express()

app.use(express.json())


// session config
app.use(
  session({
    secret:process.env.SESSION_SECRET,
    resave:false,
    saveUninitialized:true,
    cookie:{maxAge:600000} // 10 mins
  })
)



const PORT = process.env.PORT || 5000

// routes


app.get('/', (req,res)=>{
  res.send("Hello")
})

app.use("/api/user", userRoute)



connectDB()
.then(()=>{
  app.listen(PORT,()=>{
    console.log(`Server is running at http://localhost:${PORT}`)
})
}) .catch((error)=>{
  console.error("Error connecting to the database:", error.message)
})
