import React, { useState, useRef } from "react";
import { useForm } from "react-hook-form";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import { Label, TextInput, Spinner, Button, Alert } from "flowbite-react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEye, faEyeSlash } from "@fortawesome/free-solid-svg-icons";
import logo from "../assets/logo.png";
import logo_2 from "../assets/logo_2.png";
import AuthorizationPage from "./AuthorizationPage";

const SignupPasswordPage = () => {
  // VARIABLES
  const { signupPassword } = useAuth();
  const navigate = useNavigate();
  const pathname = window.location.pathname.split("/").pop();

  // STATE VARIABLES
  const [submitError, setSubmitError] = useState("");
  const [loading, setLoading] = useState(false);
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [confirmPasswordVisible, setConfirmPasswordVisible] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    watch,
  } = useForm();

  const onSubmit = async (data) => {
    try {
      const modifiedData = { ...data };
      delete modifiedData.confirm_password;

      setLoading(true); // to avoid multiple submission
      const response = await signupPassword(modifiedData, pathname);
      setLoading(false);

      if (response.status == 200) {
        setSubmitError("");
        reset();
        navigate("/");
      }
    } catch (error) {
      if (!error.response) {
        setSubmitError("No response from server");
      } else {
        setSubmitError(error.response.data.error);
      }
      setLoading(false);
    }
  };

  const onError = async () => {
    console.log("Error: While creating password while signup");
  };

  return (
    <AuthorizationPage>
      <div className="flex flex-col justify-center items-center bg-white w-96 py-8 rounded-lg shadow-lg dark:bg-gray-800 dark:text-white border border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-center mb-10">
          <img src={logo_2} className="h-11 mr-3" alt="Logo" />
          <span className="self-center whitespace-nowrap text-2xl font-semibold">
            <span style={{ color: "#04c389" }}>Foodo</span>
            <span className="dark:text-[#d9d9d9]" style={{ color: "#313131" }}>scope</span>
            <span style={{ color: "#04c389" }}>.</span>
          </span>
        </div>
        <h1 className="mb-4 font-semibold text-xl text-center text-gray-800 dark:text-white">
          Create Your Password
        </h1>
        <div className="w-20 h-1 bg-blue-500 rounded mb-6"></div>
        
        <form
          className="flex flex-col gap-4 w-4/5"
          onSubmit={handleSubmit(onSubmit, onError)}
        >
          {/* Password */}
          <div className="w-full">
            <div className="mb-1 block">
              <Label htmlFor="password1" value="Password" className="text-sm font-medium" />
            </div>
            <div className="relative w-full">
              <TextInput
                className="dark:text-black w-full"
                id="password1"
                type={passwordVisible ? "text" : "password"}
                placeholder="••••••••"
                color={errors.password ? "failure" : null}
                helperText={
                  errors.password && errors.password.type === "required"
                    ? "Password is required"
                    : errors.password && errors.password.type === "minLength"
                    ? "Minimum 8 characters required"
                    : errors.password && errors.password.type === "pattern" 
                    ? "Password must include letters, numbers and special characters (@$!%*#?&)"
                    : null
                }
                required={true}
                {...register("password", {
                  required: true,
                  minLength: 8,
                  pattern: /^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*#?&])[A-Za-z\d@$!%*#?&]+$/,
                })}
              />
              <button
                type="button"
                className="absolute w-10 h-10 top-0 right-0 flex items-center justify-center text-gray-500"
                onClick={(e) => {
                  e.preventDefault();
                  setPasswordVisible(!passwordVisible);
                }}
              >
                {passwordVisible ? (
                  <FontAwesomeIcon icon={faEye} />
                ) : (
                  <FontAwesomeIcon icon={faEyeSlash} />
                )}
              </button>
            </div>
          </div>

          {/* Confirm Password */}
          <div className="w-full">
            <div className="mb-1 block">
              <Label htmlFor="password2" value="Confirm Password" className="text-sm font-medium" />
            </div>
            <div className="relative w-full">
              <TextInput
                className="dark:text-black w-full"
                id="password2"
                type={confirmPasswordVisible ? "text" : "password"}
                placeholder="••••••••"
                color={errors.confirm_password ? "failure" : null}
                helperText={
                  errors.confirm_password &&
                  errors.confirm_password.type === "required"
                    ? "Please confirm your password"
                    : errors.confirm_password &&
                      errors.confirm_password.type === "validate"
                    ? errors.confirm_password.message
                    : null
                }
                required={true}
                {...register("confirm_password", {
                  required: true,
                  validate: (val) => {
                    if (watch("password") !== val) {
                      return "Passwords do not match";
                    }
                  },
                })}
              />
              <button
                type="button"
                className="absolute w-10 h-10 top-0 right-0 flex items-center justify-center text-gray-500"
                onClick={(e) => {
                  e.preventDefault();
                  setConfirmPasswordVisible(!confirmPasswordVisible);
                }}
              >
                {confirmPasswordVisible ? (
                  <FontAwesomeIcon icon={faEye} />
                ) : (
                  <FontAwesomeIcon icon={faEyeSlash} />
                )}
              </button>
            </div>
          </div>

          <Button 
            type="submit" 
            disabled={loading}
            className="mt-2 bg-blue-600 hover:bg-blue-700 focus:ring-blue-500 dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
          >
            {loading ? (
              <>
                <Spinner aria-label="Creating password" size="sm" light={true} />
                <span className="pl-3">Setting Password...</span>
              </>
            ) : (
              "Set Password"
            )}
          </Button>

          {/* Error handling */}
          {submitError !== "" ? (
            <Alert color="failure" className="mt-1 text-sm w-full">{submitError}</Alert>
          ) : null}

          <div className="text-center mt-2 w-full">
            <Label className="text-sm">
              Already have an account?{" "}
              <Link
                to="/login"
                className="ml-1 text-blue-600 hover:underline dark:text-blue-500 font-medium">
                Log in
              </Link>
            </Label>
          </div>
        </form>
      </div>
    </AuthorizationPage>
  );
};

export default SignupPasswordPage;
