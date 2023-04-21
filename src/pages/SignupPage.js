import React, { useState, useRef } from 'react';
import ReCAPTCHA from "react-google-recaptcha";
import { Label, TextInput, Spinner, Checkbox, Button, Alert } from 'flowbite-react';
import { useForm } from 'react-hook-form';
import { useAuth } from '../context/AuthContext';
import logo from '../assets/logo.png';
import { Link } from "react-router-dom";
import AuthorizationPage from './AuthorizationPage';
import Validate from '../components/Validate';

const SignupPage = () => {
  const {signup} = useAuth();
  const [showValidate, setShowValidate] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const recaptchaRef = useRef(null);

  const { 
    register, 
    handleSubmit, 
    formState: { errors },
    reset,
    watch
  } = useForm();
  

  const onSubmit = async (data) => {
    try {
      const modifiedData = {...data};
      delete modifiedData['confirm_password']
      
      setLoading(true);                                                         // to avoid multiple submission
      // handle captcha
      const captchaToken = recaptchaRef.current.getValue()        
      recaptchaRef.current.reset();
      const response = await signup(modifiedData, captchaToken)
      setLoading(false);

      if (response.status == 200) {
        setShowValidate(true);
        reset();
      }

    }
    catch (err) {
      if (!err?.response) {
        setSubmitError('No response from server');
      }
      else if (err.response?.status == 400) {
        setSubmitError('Missing username, password or reCaptcha has not been completed');
      }
      else if (err.response?.status == 401) {
        setSubmitError('User unauthorized, please recheck credentials');
      }
      else {
        setSubmitError('Unable to register, please try again');
      }
      setLoading(false);
    }
  }

  const onError = async () => {
    console.log("Func: onError, FIle: SignupPage.js")
  }

  // console.log(errors);
  
  return (
    <AuthorizationPage>
      <div className='flex flex-col justify-center items-center bg-white w-96 py-8 rounded-lg shadow-lg'>
        <img src={logo} className="w-24 mb-12"></img>
        <form className="flex flex-col gap-4 w-4/5" onSubmit={handleSubmit(onSubmit, onError)}>
          
          {/* Error handling */}
          {submitError !== '' ? 
            (<Alert color="failure">
              {submitError}
            </Alert>) :
            null
          }

          {showValidate && <Validate email={email}/>}

          {/* Email */}
          <div>
            <div className="mb-2 block">
              <Label
                htmlFor="email1"
                value="Your email"
              />
            </div>
            <TextInput
              id="email1"
              type="email"
              color={(errors.email) ? "failure" : null}
              placeholder="Enter valid email address"
              helperText={
                (errors.email && errors.email.type === "required") ?
                "Email is required" :
                  (errors.email && errors.email.type === "pattern") ?
                  "Enter valid email ID" : null
              }
              required={true}
              {...register("email", 
                {
                  required: true, 
                  pattern: /^[^@ ]+@[^@ ]+\.[^@ .]{2,}$/
                }
              )}
              onChange={(event) => setEmail(event.target.value)}
            />
          </div>
          
          {/* Password */}
          <div>
            <div className="mb-2 block">
              <Label
                htmlFor="password1"
                value="Your password"
              />
            </div>
            <TextInput
              id="password1"
              type="password"
              color={(errors.password) ? "failure" : null}
              helperText={
                (errors.password && errors.password.type === "required") ?
                  "Password is required" :
                  (errors.password && errors.password.type === "minLength") ?
                    "Password should be at-least 8 characters" : null
              }
              required={true}
              {...register("password", 
                {
                  required: true, 
                  minLength: 8
                }
              )}
            />
          </div>

          {/* Confirm Password */}
          <div>
            <div className="mb-2 block">
              <Label
                htmlFor="password2"
                value="Confirm password"
              />
            </div>
            <TextInput
              id="password2"
              type="password"
              color={(errors.confirm_password) ? "failure" : null}
              helperText={
                (errors.confirm_password && errors.confirm_password.type === "required") ?
                  "Please enter confirmation password" :
                  (errors.confirm_password && errors.confirm_password.type === "validate") ?
                    errors.confirm_password.message : null
              }
              required={true}
              {...register("confirm_password", 
                {
                  required: true, 
                  validate: (val) => {
                    if (watch('password') !== val) {
                      return 'Passwords do not match' // this return value is the message
                    }
                  },
                  minLength: 8
                }
              )}
            />
          </div>
          
          <ReCAPTCHA
            ref={recaptchaRef}
            sitekey='6Lc_jqclAAAAANrsVtXVa9A5cdGsBL8SX9Wiy2Ap'
          />

          <Button type="submit" disabled={loading} className='mt-4'>
            {loading ?
             <><Spinner aria-label="Left-aligned spinner example" size='xs'/><span className='pl-3'>Submitting</span></>
             :
             'Submit'
            }
          </Button>

          <Label className="mt-4 text-center">
              Already have an account?
              <Link
                to="/login"
                className="ml-1 text-blue-600 hover:underline dark:text-blue-500"
              >
                Log in
              </Link>
            </Label>
        </form>
      </div>
    </AuthorizationPage>
  )
}

export default SignupPage;