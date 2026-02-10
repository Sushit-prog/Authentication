import { loginUser, logoutUser, registerUser } from "../services/user.service.js"

export const signup = async(req,res)=>{
  const {username,password} = req.body
  try{
    const user = await registerUser(username,password)
    res.status(201).json({
      success:true,
      message:"User registered successfully",
      data:user
    })
  } catch(error){
    res.status(500).json({
      success:false,
      message:"Error signing up",
      error:error.message
    })
  }
}

export const login = async(req,res)=>{
  const {username,password} = req.body
  try {
    const user = await loginUser(username,password)

    // save userId in session
    req.session.userId = user._id
    res.status(200).json({
      success:true,
      message:"Login successful"
    })
  } catch (error) {
     res.status(500).json({
      success:false,
      message:"Error logging in",
      error:error.message
    })
  }
}

export const logout = async(req,res)=>{
  // const user = 
  try {
    const user = await logoutUser(req.session)
    res.clearCookie('connect.sid')

    res.status(200).json({
      success:true,
      message:"Logout successful"
    })
  } catch (error) {
    res.status(500).json({
      success:false,
      message:"Error logging out",
      error:error.message
    })
  }
}