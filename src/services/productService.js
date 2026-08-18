import {
  collection,
  doc,
  getDoc,
  getDocs,
  query,
  orderBy,
  limit,
  setDoc,
  updateDoc,
  deleteDoc,
  serverTimestamp,
} from "firebase/firestore";
import { db, isFirebaseConfigured } from "./firebase";
import demoService from "./demoService";
import businessConfig from "../config/businessConfig";

const PRODUCTS_COLLECTION = "products";
const CONFIG_DOC = "config/business";

function friendlyError(error) {
  const message = String(error?.message || error || "");
  if (message.includes("permission-denied") || message.includes("Permission denied")) {
    return "You do not have permission to do this. Please log in and try again.";
  }
  if (message.includes("network") || message.includes("unavailable")) {
    return "We could not reach the server. Please check your internet connection and try again.";
  }
  return "Something went wrong. Please try again.";
}

export const productService = {
  async getProducts(count = 200) {
    if (!isFirebaseConfigured) return demoService.getProducts();
    try {
      const q = query(
        collection(db, PRODUCTS_COLLECTION),
        orderBy("createdAt", "desc"),
        limit(count),
      );
      const snapshot = await getDocs(q);
      return snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
    } catch (error) {
      throw new Error(friendlyError(error));
    }
  },

  async getProduct(id) {
    if (!id) return null;
    if (!isFirebaseConfigured) return demoService.getProduct(id);
    try {
      const snap = await getDoc(doc(db, PRODUCTS_COLLECTION, id));
      if (!snap.exists()) return null;
      return { id: snap.id, ...snap.data() };
    } catch (error) {
      throw new Error(friendlyError(error));
    }
  },

  async addProduct(id, data) {
    if (!isFirebaseConfigured) return demoService.addProduct(data);
    try {
      const ref = doc(db, PRODUCTS_COLLECTION, id);
      const payload = {
        ...data,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      };
      await setDoc(ref, payload);
      return { id, ...payload };
    } catch (error) {
      throw new Error(friendlyError(error));
    }
  },

  async updateProduct(id, data) {
    if (!isFirebaseConfigured) return demoService.updateProduct(id, data);
    try {
      const ref = doc(db, PRODUCTS_COLLECTION, id);
      const payload = { ...data, updatedAt: serverTimestamp() };
      await updateDoc(ref, payload);
      return { id, ...payload };
    } catch (error) {
      throw new Error(friendlyError(error));
    }
  },

  async deleteProduct(id) {
    if (!isFirebaseConfigured) return demoService.deleteProduct(id);
    try {
      await deleteDoc(doc(db, PRODUCTS_COLLECTION, id));
    } catch (error) {
      throw new Error(friendlyError(error));
    }
  },

  async setProductStatus(id, status) {
    return this.updateProduct(id, { status: status === "sold" ? "sold" : "available" });
  },

  async getSettings() {
    if (!isFirebaseConfigured) return demoService.getSettings();
    try {
      const snap = await getDoc(doc(db, CONFIG_DOC));
      if (!snap.exists()) return null;
      return snap.data();
    } catch (error) {
      throw new Error(friendlyError(error));
    }
  },

  async updateSettings(settings) {
    if (!isFirebaseConfigured) return demoService.updateSettings(settings);
    try {
      const payload = { ...businessConfig, ...settings, updatedAt: serverTimestamp() };
      await setDoc(doc(db, CONFIG_DOC), payload, { merge: true });
      return payload;
    } catch (error) {
      throw new Error(friendlyError(error));
    }
  },
};

export default productService;