import axios from "axios";
import { SERVICES } from "../config/services.js";

export const getPatient = async (patientId) => {
  try {
    const res = await axios.get(`${SERVICES.CLINIC}/api/patients/${patientId}`);
    return res.data;
  } catch (err) {
    return null;
  }
};
