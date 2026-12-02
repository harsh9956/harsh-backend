import { ApiError } from "../utils/ApiError.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import jwt from "jsonwebtoken";
import { User } from "../models/user.model.js";

export const verifyJWT=asyncHandler(async(req,res,next)=>{
  try{
  const token= req.cookies?.accessToken || req.header("Authorization")?.replace("Bearer", "")
  if(!token){
    throw new ApiError(401,"Unauthorised requeset")
  }

  const decodedToken=  jwt.verify(token,process.env.ACCESS_TOCKEN_SECRET)
  const user=await User.findById(decodedToken?._id).select("-password -refreshToken")
  if(!user){
    //next _vedio discuess about frontend
    throw new ApiError(401,"Invailed Access Tocken")
  }
  req.user=user;
  next();
}
catch(error){
  throw new ApiError(401,error?.message || "Invailed Access token")

}
})