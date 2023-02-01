import axios from "axios";
import { API_BASE_URL } from "../config";

const instance = axios.create({
  baseURL: API_BASE_URL,
  timeout: 5000,
  timeoutErrorMessage: "Unable to connect.",
});

export default instance;
