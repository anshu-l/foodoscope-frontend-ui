import React, { useState, useRef, useEffect } from "react";
import ReCAPTCHA from "react-google-recaptcha";
import { Label, TextInput, Spinner, Button, Alert } from "flowbite-react";
import { useForm } from "react-hook-form";
import { useAuth } from "../context/AuthContext";
import logo from "../assets/logo.png";
import logo_2 from "../assets/logo_2.png";
import { Link, useLocation } from "react-router-dom";
import AuthorizationPage from "./AuthorizationPage";
import Validate from "../components/Validate";
import { AnimatePresence, motion } from "framer-motion";
// Import eye icons - you can use react-icons or any icon library
import { faEye, faEyeSlash } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";


const SignupPage = () => {
	const { signup, googleSignup, handleOAuthCallback } = useAuth();
	const [showValidate, setShowValidate] = useState(false);
	const [submitError, setSubmitError] = useState("");
	const [email, setEmail] = useState("");
	const [loading, setLoading] = useState(false);
	const [showPassword, setShowPassword] = useState(false);
	const recaptchaRef = useRef(null);
	const location = useLocation();

	const {
		register,
		handleSubmit,
		formState: { errors },
		reset,
		watch,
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
						setShowValidate(true);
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

	const onSubmit = async (data) => {
		try {
			const modifiedData = {
				...data,
			};

			setLoading(true); // to avoid multiple submission
			// handle captcha
			const captchaToken = recaptchaRef.current.getValue();
			recaptchaRef.current.reset();
			const response = await signup(modifiedData, captchaToken);
			setLoading(false);

			if (response.status == 200) {
				setShowValidate(true);
				setSubmitError("");
				reset();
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

	const handleGoogleSignupClick = (e) => {
		e.preventDefault();
		googleSignup();
	};

	const onError = async () => {
		console.log("Error: While sending email for signing up");
	};

	const togglePasswordVisibility = () => {
		setShowPassword(!showPassword);
	};

	return (
		<AuthorizationPage>
			<AnimatePresence mode="wait">
				{!showValidate ? (
					<div className="scale-[0.7]">
						<motion.div
							key="signup-form"
							initial={{ opacity: 1 }}
							exit={{ opacity: 0 }}
							className="flex flex-col justify-center items-center bg-white w-full max-w-[420px] py-6 px-4 md:px-6 rounded-lg shadow-xl dark:bg-gray-800 dark:text-white border border-gray-200 dark:border-gray-700 mx-4 my-4"
						>
							<div className="flex items-center justify-center mb-10">
								<img src={logo_2} className="h-11 mr-3" alt="Logo" />
								<span className="self-center whitespace-nowrap text-2xl font-semibold">
									<span style={{ color: "#04c389" }}>Foodo</span>
									<span className="dark:text-[#d9d9d9]" style={{ color: "#313131" }}>scope</span>
									<span style={{ color: "#04c389" }}>.</span>
								</span>
							</div>
							<h1 className="mb-4 font-semibold text-xl text-center text-gray-800 dark:text-white">
								Create Your Account
							</h1>
							<div className="w-20 h-1 bg-blue-500 rounded mb-6"></div>

							{/* Google Signup Button */}
							<div className="w-full mb-4">
								<div className="flex justify-center">
									<button
										onClick={handleGoogleSignupClick}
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
										<span className="text-sm font-medium text-gray-600">Sign up with Google</span>
									</button>
								</div>
							</div>

							{/* Divider */}
							<div className="flex items-center justify-center w-full mb-4">
								<div className="border-t border-gray-300 dark:border-gray-600 flex-grow mr-3"></div>
								<span className="text-gray-500 dark:text-gray-400 text-sm">or sign up with email</span>
								<div className="border-t border-gray-300 dark:border-gray-600 flex-grow ml-3"></div>
							</div>

							{/* Show error message if any */}
							{submitError && (
								<div className="w-full mb-4">
									<Alert color="failure">{submitError}</Alert>
								</div>
							)}

							<form
								className="flex flex-col gap-4 w-full"
								onSubmit={handleSubmit(onSubmit, onError)}>

								<div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
									{/* First Name */}
									<div>
										<div className="mb-1 block">
											<Label htmlFor="firstName" value="First Name" className="text-sm font-medium" />
										</div>
										<TextInput
											className="dark:text-black"
											id="firstName"
											type="text"
											color={errors.firstName ? "failure" : null}
											placeholder="Enter first name"
											helperText={
												errors.firstName && errors.firstName.type === "required"
													? "First name is required"
													: errors.firstName && errors.firstName.type === "pattern"
														? "Only letters allowed (no spaces or numbers)"
														: null
											}
											required={true}
											{...register("firstName", {
												required: true,
												pattern: /^[A-Za-z]+$/,
												validate: value => !/\s/.test(value) || "No spaces allowed"
											})}
										/>
									</div>

									{/* Last Name */}
									<div>
										<div className="mb-1 block">
											<Label htmlFor="lastName" value="Last Name" className="text-sm font-medium" />
										</div>
										<TextInput
											className="dark:text-black"
											id="lastName"
											type="text"
											color={errors.lastName ? "failure" : null}
											placeholder="Enter last name"
											helperText={
												errors.lastName && errors.lastName.type === "required"
													? "Last name is required"
													: errors.lastName && errors.lastName.type === "pattern"
														? "Only letters allowed (no spaces or numbers)"
														: errors.lastName && errors.lastName.type === "validate"
															? errors.lastName.message
															: null
											}
											required={true}
											{...register("lastName", {
												required: true,
												pattern: /^[A-Za-z]+$/,
												validate: value => !/\s/.test(value) || "No spaces allowed"
											})}
										/>
									</div>
								</div>

								{/* Email */}
								<div>
									<div className="mb-1 block">
										<Label htmlFor="email1" value="Email Address" className="text-sm font-medium" />
									</div>
									<TextInput
										className="dark:text-black"
										id="email1"
										type="email"
										color={errors.email ? "failure" : null}
										placeholder="Enter a valid email address"
										helperText={
											errors.email && errors.email.type === "required"
												? "Email is required"
												: errors.email && errors.email.type === "pattern"
													? "Enter a valid email address"
													: null
										}
										required={true}
										{...register("email", {
											required: true,
											pattern: /^[^@ ]+@[^@ ]+\.[^@ .]{2,}$/,
										})}
										onChange={(e) => setEmail(e.target.value)}
									/>
								</div>

								{/* Password with Eye Icon */}
								<div>
									<div className="mb-1 block">
										<Label htmlFor="password" value="Password" className="text-sm font-medium" />
									</div>
									<div className="relative" style={{ minHeight: "44px" }}>
										<TextInput
											className="dark:text-black"
											id="password"
											type={showPassword ? "text" : "password"}
											color={errors.password ? "failure" : null}
											placeholder="Enter a strong password"
											required={true}
											{...register("password", {
												required: true,
												minLength: 8,
												pattern: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]).+$/,
											})}
											style={{ paddingRight: '2.5rem' }}
										/>
										<button
											type="button"
											className="absolute top-1/2 right-3 -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:text-gray-500 dark:hover:text-gray-300 focus:outline-none"
											style={{ height: "24px", width: "24px", display: "flex", alignItems: "center", justifyContent: "center" }}
											onClick={togglePasswordVisibility}
											tabIndex={-1}
										>
											<FontAwesomeIcon icon={showPassword ? faEyeSlash : faEye} className="h-5 w-5" />
										</button>
									</div>
									<div className={`text-xs mt-1 min-h-[18px] ${errors.password ? "text-red-600" : "text-gray-500"}`} >
										{errors.password && errors.password.type === "required"
											? "Password is required"
											: errors.password && errors.password.type === "minLength"
												? "Password must be at least 8 characters"
												: errors.password && errors.password.type === "pattern"
													? "Password must contain uppercase, lowercase, number, and special character"
													: "Password must be at least 8 characters and include uppercase, lowercase, number, and special character."
										}
									</div>
								</div>

								{/* Confirm Password */}
								<div>
									<div className="mb-1 block">
										<Label htmlFor="confirmPassword" value="Confirm Password" className="text-sm font-medium" />
									</div>
									<div className="relative" style={{ minHeight: "44px" }}>
										<TextInput
											className="dark:text-black"
											id="confirmPassword"
											type={showPassword ? "text" : "password"}
											color={errors.confirmPassword ? "failure" : null}
											placeholder="Re-enter your password"
											required={true}
											{...register("confirmPassword", {
												required: "Confirm password is required",
												validate: (value) => value === watch("password") || "Passwords do not match",
											})}
											style={{ paddingRight: '2.5rem' }}
										/>
										<button
											type="button"
											className="absolute top-1/2 right-3 -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:text-gray-500 dark:hover:text-gray-300 focus:outline-none"
											style={{ height: "24px", width: "24px", display: "flex", alignItems: "center", justifyContent: "center" }}
											onClick={togglePasswordVisibility}
											tabIndex={-1}
										>
											<FontAwesomeIcon icon={showPassword ? faEyeSlash : faEye} className="h-5 w-5" />
										</button>
									</div>
									{errors.confirmPassword && (
										<div className="text-xs mt-1 text-red-600 min-h-[18px]">
											{errors.confirmPassword.message}
										</div>
									)}
								</div>

								<div className="flex justify-center scale-90 transform origin-top mt-1">
									<ReCAPTCHA
										ref={recaptchaRef}
										sitekey="6LeP0IkpAAAAAGXRJvBuiv86G5NP_FkstoWWY35C"
									/>
								</div>

								<Button
									type="submit"
									disabled={loading}
									className="mt-1 bg-blue-600 hover:bg-blue-700 focus:ring-blue-500 dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800">
									{loading ? (
										<>
											<Spinner aria-label="Signing up" size="sm" light={true} />
											<span className="pl-3">Creating Account...</span>
										</>
									) : (
										"Create Account"
									)}
								</Button>

								<div className="text-center mt-2">
									<Label className="text-sm">
										Already have an account?{" "}
										<Link
											to="/login"
											className="ml-1 text-blue-600 hover:underline dark:text-blue-500 font-medium">
											Log in
										</Link>
									</Label>
								</div>

								<div className="text-center text-xs text-gray-500 dark:text-gray-400">
									By creating an account, you agree to our{" "}
									<a href="/termsandcondition" className="text-blue-600 hover:underline dark:text-blue-500">
										Terms
									</a>{" "}
									and{" "}
									<a href="/privacy" className="text-blue-600 hover:underline dark:text-blue-500">
										Privacy Policy
									</a>
								</div>
							</form>
						</motion.div>
					</div>
				) : (
					<motion.div
						key="verification-screen"
						initial={{ opacity: 0 }}
						animate={{ opacity: 1 }}
						className="flex flex-col justify-center items-center w-full max-w-[500px] mx-4 my-4"
					>
						<Validate email={email} />
						<motion.div
							initial={{ opacity: 0 }}
							animate={{ opacity: 1, transition: { delay: 0.5 } }}
							className="mt-6"
						>
							<Link
								to="/login"
								className="text-blue-600 hover:bg-blue-50 dark:hover:bg-gray-700 px-4 py-2 rounded-lg transition-colors duration-200">
								Return to Login
							</Link>
						</motion.div>
					</motion.div>
				)}
			</AnimatePresence>
		</AuthorizationPage>
	);
};

export default SignupPage;