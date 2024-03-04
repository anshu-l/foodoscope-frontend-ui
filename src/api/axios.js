import axios from "axios";

export default axios.create({
  baseURL: "https://api.foodoscope.co.in",
  headers: {
    "Content-type": "application/json",
    "Access-Control-Allow-Origin": "*",
  }
});