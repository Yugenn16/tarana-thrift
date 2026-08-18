import { compressImage } from "../utils/image";
import { isFirebaseConfigured } from "./firebase";
import demoService from "./demoService";

const cloudName = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME;
const uploadPreset = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET;

export const storageService = {
  isStoredImage() {
    return false;
  },

  async uploadImages(files, productId) {
    if (!isFirebaseConfigured) return demoService.uploadImages(files);
    if (!cloudName || !uploadPreset) {
      throw new Error(
        "Image uploads are not configured yet. Add VITE_CLOUDINARY_CLOUD_NAME and VITE_CLOUDINARY_UPLOAD_PRESET to your .env file.",
      );
    }

    const urls = [];
    for (const file of files) {
      try {
        const blob = await compressImage(file);
        const uniqueId = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
        const formData = new FormData();
        formData.append("file", blob, `${productId}-${uniqueId}.jpg`);
        formData.append("upload_preset", uploadPreset);
        formData.append("folder", "tarana-thrift");
        formData.append("public_id", `${productId}-${uniqueId}`);

        const response = await fetch(
          `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`,
          { method: "POST", body: formData },
        );
        if (!response.ok) {
          throw new Error(`Cloudinary responded with ${response.status}`);
        }
        const data = await response.json();
        urls.push(data.secure_url);
      } catch {
        throw new Error("Could not upload one or more images. Please try again.");
      }
    }
    return urls;
  },

  async deleteImages() {
    return [];
  },
};

export default storageService;