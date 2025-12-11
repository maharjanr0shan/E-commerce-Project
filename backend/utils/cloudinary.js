const cloudinary = require("cloudinary").v2;
const fs = require("fs");
const path = require("path");

// Configuration (move secrets to environment variables for security)
cloudinary.config({
  cloud_name: "dzr1cg21o",
  api_key: "388759252825594",
  api_secret: "eVuPF0ql_FYb6snvkxn8-3ogWgk", // Click 'View API Keys' above to copy your API secret
});

const cloudinaryUploadImg = async (fileToUploads) => {
  console.log(fileToUploads, "file to upload");
  try {
    if (!fileToUploads) return null;

    const resolvedPath = path.resolve(fileToUploads); // Ensure the path is correctly resolved
    console.log(resolvedPath, "resolved file path to upload");

    const response = await cloudinary.uploader.upload(fileToUploads, {
      resource_type: "auto",
    });
    console.log("file is uploaded successfully in cloudinary", response);
    return response;
  } catch (error) {
    console.error("Error uploading to Cloudinary:", error.message);
    if (fs.existsSync(fileToUploads)) {
      fs.unlinkSync(fileToUploads); // Remove the locally saved temporary file
    }
    return null;
  }
};
// Delete Image
const cloudinaryDeleteImg = async (fileToDelete) => {
  return new Promise((resolve, reject) => {
    cloudinary.uploader.destroy(fileToDelete, (error, result) => {
      if (error) reject(error); // Handle errors
      resolve(result); // Return deletion result
    });
  });
};

module.exports = { cloudinaryUploadImg, cloudinaryDeleteImg };
