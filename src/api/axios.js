import axios from "axios";

export default axios.create({
  baseURL: "https://api.foodbytes.co.in",
  headers: {
    "Content-type": "application/json",
    "Access-Control-Allow-Origin": "*",
  }
});