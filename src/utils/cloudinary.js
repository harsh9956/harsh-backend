
import "dotenv/config";
import { v2 as cloudinary } from "cloudinary";
import fs from "fs";

 

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

 
const uploadOnCloudinary = async (localFilePath) => {
  try {
    if (!localFilePath) return null;
    //upload the file on cloudinary
    const response = await cloudinary.uploader.upload(localFilePath, {
      resource_type: "auto",
    });
    // file has been uploaded successfully
    // console.log("file is upload on cloudinary", response.url);
    // fs.unlinkSync(localFilePath)//
    // 
    //  ager hm cha rahe hai ki jo fronted se data aa raha hai vo pahle local me aaye uske baad cloudinary me jaye ager chala jaye to yaha se bhi delete ho jaye 
    return response;
  }  
    // catch(error){
    //    fs.unlinkSync(localFilePath)// remove the local save tempory file as the upload operation got failed
    //    return null
    // }sir ka code hai
   catch (error) {
    console.log("Cloudinary upload error:", error);

    if (localFilePath && fs.existsSync(localFilePath)) {
      fs.unlinkSync(localFilePath);
    }

    return null;
  }
};

export { uploadOnCloudinary };
