import React, { useState, useEffect, useRef } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEye, faEyeSlash } from "@fortawesome/free-solid-svg-icons";
import ReCAPTCHA from "react-google-recaptcha";
import {
  Label,
  TextInput,
  Checkbox,
  Button,
  Alert,
  Spinner,
} from "flowbite-react";
import { useForm } from "react-hook-form";
import { useAuth } from "../context/AuthContext";
import logo_2 from "../assets/logo_2.png";
import { useNavigate, Link, useLocation } from "react-router-dom";
import AuthorizationPage from "./AuthorizationPage";

const LoginPage = () => {
  const { login, googleLogin, handleOAuthCallback, getProfile } = useAuth();
  const [success, setSuccess] = useState(false);
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const recaptchaRef = useRef(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm();

  // Check for token in URL (from OAuth callback)
  useEffect(() => {
    const searchParams = new URLSearchParams(location.search);
    const token = searchParams.get('token');
    
    if (token) {
      const processToken = async () => {
        try {
          setLoading(true);
          const success = await handleOAuthCallback(token);
          if (success) {
            navigateAccordingToRole();
          } else {
            setSubmitError("Failed to authenticate with Google");
          }
        } catch (error) {
          console.error("Error processing OAuth callback:", error);
          setSubmitError("Authentication error");
        } finally {
          setLoading(false);
        }
      };
      
      processToken();
      
      // Clean up URL
      window.history.replaceState({}, document.title, location.pathname);
    }
  }, [location]);

  const navigateAccordingToRole = () => {
    const userInfo = getProfile();
    
    // Check for the redirect flag
    const shouldRedirectToAdmin = localStorage.getItem("redirectToAdmin") === "true";
    if (shouldRedirectToAdmin) {
      localStorage.removeItem("redirectToAdmin"); // Clear the flag
      navigate("/admin");
      return;
    }
    
    // Fallback navigation based on role
    navigate(
      (() => {
        if (userInfo && (userInfo.accessLevel === 0 || userInfo.accessLevel === 1)) {
          return "/admin";
        }
        return "/";
      })()
    );
  };

  const onSubmit = async (data) => {
    try {
      // console.log(data);
      setLoading(true); // to avoid multiple submission
      const captchaToken = recaptchaRef.current.getValue();
      recaptchaRef.current.reset();
      const response = await login(data, captchaToken);
      setLoading(false);

      if (response.status == 200) {
        setSuccess(true);
        reset();
      }

      navigateAccordingToRole();
    } catch (err) {
      console.log(err);
      if (!err?.response) {
        setSubmitError("No response from server");
      } else if (err.response?.status == 400) {
        setSubmitError(
          "Missing username or password, or captcha needs to be completed"
        );
      } else if (err.response?.status == 401) {
        setSubmitError("Unauthorized access, please recheck credentials");
      } else if (err.response?.status == 406) {
        setSubmitError("Please verify your account through email");
      } else {
        setSubmitError("Unable to login, please try again");
      }
      setSuccess(false);
      setLoading(false);
    }
  };

  const handleGoogleLoginClick = (e) => {
    e.preventDefault();
    googleLogin();
  };

  const onError = async () => {
    console.log("Func: onError, FIle: LoginPage.js");
  };

  return (
    <AuthorizationPage>
      <div className="scale-[0.9]">
      <div className="flex flex-col justify-center items-center bg-white dark:bg-gray-800 w-96 py-8 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-center mb-10">
          <img src={logo_2} className="h-11 mr-3" alt="Logo" />
          <span className="self-center whitespace-nowrap text-2xl font-semibold">
            <span style={{ color: "#04c389" }}>Foodo</span>
            <span className="dark:text-[#d9d9d9]" style={{ color: "#313131" }}>scope</span>
            <span style={{ color: "#04c389" }}>.</span>
          </span>
        </div>

        <h1 className="mb-4 font-semibold text-xl text-center text-gray-800 dark:text-white">
          Login to Your Account
        </h1>
        <div className="w-20 h-1 bg-blue-500 rounded mb-6"></div>

        <form
          className="flex flex-col gap-4 w-4/5"
          onSubmit={handleSubmit(onSubmit, onError)}
        >
          <div>
            <div className="mb-2 block">
              <Label htmlFor="email1" value="Your email" />
            </div>
            {}
            <TextInput
              id="email1"
              type="email"
              placeholder="Email address"
              color={errors.email ? "failure" : null}
              helperText={
                errors.email && errors.email.type === "required"
                  ? "Email is required"
                  : errors.email && errors.email.type === "pattern"
                  ? "Enter valid email ID"
                  : null
              }
              required={true}
              {...register("email", {
                required: true,
                pattern: /^[^@ ]+@[^@ ]+\.[^@ .]{2,}$/,
              })}
            />
          </div>

          <div>
            <div className="mb-2 block">
              <Label htmlFor="password1" value="Your password" />
            </div>
            <div className="relative">
              <TextInput
                id="password1"
                type={passwordVisible ? 'text' : 'password'}
                placeholder="Password"
                color={errors.password ? "failure" : null}
                helperText={
                  errors.password && errors.password.type === "required"
                    ? "Password is required"
                    : errors.password && errors.password.type === "minLength"
                    ? "Password should be at-least 8 characters long."
                    : null
                }
                required={true}
                {...register("password", {
                  required: true,
                  minLength: 8,
                })}
              />
              <button
                type="button"
                className="absolute w-16 top-3 right-0 flex items-center justify-center px-4 text-gray-600"
                onClick={() => setPasswordVisible(!passwordVisible)}
              >
                {passwordVisible ? (
                  <FontAwesomeIcon icon={faEye} />
                ) : (
                  <FontAwesomeIcon icon={faEyeSlash} />
                )}
              </button>
            </div>
          </div>
          {/* {console.log(submitError)} */}
          {submitError && <Alert color="failure">{submitError}</Alert>}

          <Button 
            type="submit" 
            disabled={loading} 
            className="mt-4 bg-blue-600 hover:bg-blue-700 focus:ring-blue-500 dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
          >
            {loading ? (
              <>
                <Spinner aria-label="Left-aligned spinner example" size="xs" />
                <span className="pl-3">Submitting</span>
              </>
            ) : (
              "Submit"
            )}
          </Button>

          <div className="flex items-center justify-center my-2">
            <div className="border-t border-gray-300 dark:border-gray-600 flex-grow mr-3"></div>
            <span className="text-gray-500 dark:text-gray-400 text-sm">or</span>
            <div className="border-t border-gray-300 dark:border-gray-600 flex-grow ml-3"></div>
          </div>

          <div className="flex justify-center">
            <button
              onClick={handleGoogleLoginClick}
              className="flex items-center justify-center w-72 py-3 px-5 rounded-md focus:outline-none"
              style={{ 
                backgroundColor: "#f2f2f2", 
                border: "none",
                boxShadow: "0px 1px 3px rgba(0,0,0,0.1)"
              }}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" style={{ marginRight: "10px" }}>
                <path
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  fill="#4285F4"
                />
                <path
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  fill="#34A853"
                />
                <path
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                  fill="#FBBC05"
                />
                <path
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                  fill="#EA4335"
                />
              </svg>
              <span className="text-sm font-medium text-gray-600">Sign in with Google</span>
            </button>
          </div>

          <ReCAPTCHA
            ref={recaptchaRef}
            sitekey="6LeP0IkpAAAAAGXRJvBuiv86G5NP_FkstoWWY35C"
          />

          <div className="flex flex-col gap-3 mt-4">
            <Label className="text-center">
              Don't have an account?
              <Link
                to="/signup"
                className="ml-1 text-blue-600 hover:underline dark:text-blue-500 font-medium"
              >
                Sign up
              </Link>
            </Label>
            <Label className="text-center">
              Forgot Password?
              <Link
                to="/forgot"
                className="ml-1 text-blue-600 hover:underline dark:text-blue-500 font-medium"
              >
                Click here
              </Link>
            </Label>
          </div>
        </form>
      </div>
      </div>
    </AuthorizationPage>
  );
};

export default LoginPage;
