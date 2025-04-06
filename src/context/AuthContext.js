import { createContext, useState, useContext, useEffect } from "react";
import axios from "../api/axios";
import { useNavigate } from "react-router-dom";

const AuthContext = createContext({});

export function useAuth() {
  return useContext(AuthContext);
}

export function AuthProvider({ children }) {
  const navigate = useNavigate();
  const [profile, setProfile] = useState(null);
  const [lastUpdated, setLastUpdated] = useState(Date.now());

  async function login(data, captchaToken) {
    data = { ...data, captchaToken };
    const response = await axios.post("/login", JSON.stringify(data), {
      headers: {
        "Content-Type": "application/json",
        "Access-Control-Allow-Origin": "*",
      },
    });

    storeToken(response.data.token);
    await fetchProfile();
    return response;
  }

  async function signup(data, captchaToken) {
    data = { ...data, captchaToken };
    const response = await axios.post("/register", JSON.stringify(data), {
      headers: {
        "Content-Type": "application/json",
        "Access-Control-Allow-Origin": "*",
      },
    });
    return response;
  }

  async function signupPassword(data, pathname) {
    console.log('the path for singup is ', pathname);
    const response = await axios.post(`verify/${pathname}`, JSON.stringify(data), {
      headers: {
        "Content-Type": "application/json",
        "Access-Control-Allow-Origin": "*",
      },
    });
    return response;
  }

  async function forgot(data, captchaToken) {
    data = { ...data, captchaToken };
    const response = await axios.post("/profile/reset", JSON.stringify(data), {
      headers: {
        "Content-Type": "application/json",
        "Access-Control-Allow-Origin": "*",
      },
    });
    return response;
  }

  function storeToken(token) {
    localStorage.setItem("jwtToken", token);
  }

  function getToken() {
    const returnVal = localStorage.getItem("jwtToken");
    return returnVal ? returnVal : 0;
  }

  async function fetchProfile() {
    try {
      const response = await axios.get("/profile", {
        headers: {
          Authorization: `Bearer ${getToken()}`,
        },
      });
      
      if (response?.data?.user) {
        const newProfile = response.data.user;
        localStorage.setItem("userInfo", JSON.stringify(newProfile));
        
        setProfile(prevProfile => {
          const hasChanged = !prevProfile || 
            prevProfile.tokens !== newProfile.tokens ||
            JSON.stringify(prevProfile) !== JSON.stringify(newProfile);
          
          if (hasChanged) {
            setLastUpdated(Date.now());
            return newProfile;
          }
          return prevProfile;
        });
        
        return newProfile;
      }
      return null;
    } catch (error) {
      if (error.response?.status === 401) {
        console.log("Unauthorized");
        logout();
      }
      return null;
    }
  }

  async function authenticateUser() {
    try {
      const response = await axios.get("/profile", {
        headers: {
          Authorization: `Bearer ${getToken()}`,
        },
      });
      return "user" in response.data;
    } catch (error) {
      if (error.response?.status === 401) {
        logout();
      }
      return false;
    }
  }

  function getProfile() {
    if (profile) return profile;
    const returnVal = JSON.parse(localStorage.getItem("userInfo"));
    if (returnVal) setProfile(returnVal);
    return returnVal;
  }

  function logout() {
    localStorage.removeItem("jwtToken");
    localStorage.removeItem("userInfo");
    setProfile(null);
    setLastUpdated(Date.now());
    navigate("/");
  }

  async function resetPassword(data, pathname) {
    const response = await axios.post(`/profile/${pathname}`, JSON.stringify(data), {
      headers: {
        "Content-Type": "application/json",
        "Access-Control-Allow-Origin": "*",
      },
    });
    return response;
  }

  function updatePassword() {}

  useEffect(() => {
    const storedProfile = localStorage.getItem("userInfo");
    if (storedProfile) {
      setProfile(JSON.parse(storedProfile));
    }
    
    fetchProfile();
  }, []);

  let value = {
    getToken,
    getProfile,
    fetchProfile,
    authenticateUser,
    login,
    logout,
    signup,
    signupPassword,
    resetPassword,
    updatePassword,
    forgot,
    lastUpdated
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export default AuthContext;
