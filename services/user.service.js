import bcrypt from 'bcryptjs';
import {User} from '../models/user.model.js';

export const registerUser = async(username,password)=>{
  const hashedPassword = await bcrypt.hash(password,10)
  const user = new User({username, password:hashedPassword})
  return await user.save()
}


export const loginUser = async(username,password)=>{
  const user = await User.findOne({username})

  if(!user || !(await bcrypt.compare(password,user.password))){
    throw new Error("Invalid username or password")
  }

  return user
}

export const logoutUser = async(session)=>{
  return new Promise((resolve,reject)=>{
    session.destroy((err)=>{
      if(err) return reject(err)
        resolve()
    })
  })
}