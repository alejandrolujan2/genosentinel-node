import axios from "axios";
import { SERVICES } from "../config/services.js";

export const getUserFromAuth = async (userId) => {
  try {
    const res = await axios.get(`${SERVICES.AUTH}/api/users/${userId}`);
    return res.data;
  } catch (err) {
    return null;
  }
};
