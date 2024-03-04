import axios from "axios";

export default axios.create({
  baseURL: "http://api.foodoscope.com",
  headers: {
    "Content-type": "application/json",
    "Access-Control-Allow-Origin": "*",
  }
});