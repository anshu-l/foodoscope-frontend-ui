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
import { useNavigate, Link } from "react-router-dom";
import AuthorizationPage from "./AuthorizationPage";
import { GoogleLogin } from "@react-oauth/google";

const LoginPage = () => {
  const { login, googleLogin, getProfile } = useAuth();
  const [success, setSuccess] = useState(false);
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const recaptchaRef = useRef(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm();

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

  const handleGoogleSuccess = async (credentialResponse) => {
    try {
      setLoading(true);
      const response = await googleLogin(credentialResponse.credential);
      setLoading(false);

      if (response.status === 200) {
        setSuccess(true);
        navigateAccordingToRole();
      }
    } catch (err) {
      console.log(err);
      if (!err?.response) {
        setSubmitError("No response from server");
      } else if (err.response?.status === 401) {
        setSubmitError("Unauthorized access, please try again");
      } else {
        setSubmitError("Unable to login with Google, please try again");
      }
      setSuccess(false);
      setLoading(false);
    }
  };

  const handleGoogleError = () => {
    setSubmitError("Google login failed. Please try again.");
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
            <GoogleLogin
              onSuccess={handleGoogleSuccess}
              onError={handleGoogleError}
              shape="rectangular"
              size="large"
              text="signin_with"
              logo_alignment="center"
              width="250px"
            />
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
