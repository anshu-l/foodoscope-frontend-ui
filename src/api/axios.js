import axios from "axios";

export default axios.create({
  baseURL: "http://cosylab-api-dashboard-server-env.eba-tnjirp9k.ap-south-1.elasticbeanstalk.com/",
  headers: {
    "Content-type": "application/json",
    "Access-Control-Allow-Origin": "*",
  }
});