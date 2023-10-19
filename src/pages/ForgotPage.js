import React, {
  useState,
  useRef
} from "react";
import ReCAPTCHA from "react-google-recaptcha";
import {
  Label,
  TextInput,
  Spinner,
  Checkbox,
  Button,
  Alert,
} from "flowbite-react";
import {
  useForm
} from "react-hook-form";
import {
  useAuth
} from "../context/AuthContext";
import logo from "../assets/logo.png";
import {
  Link
} from "react-router-dom";
import AuthorizationPage from "./AuthorizationPage";
import Validate from "../components/Validate";

const ForgotPage = () => {
    const {
      forgot
    } = useAuth();
    const [showValidate, setShowValidate] = useState(false);
    const [submitError, setSubmitError] = useState("");
    const [email, setEmail] = useState("");
    const [loading, setLoading] = useState(false);
    const recaptchaRef = useRef(null);

    const {
      register,
      handleSubmit,
      formState: {
        errors
      },
      reset,
      watch,
    } = useForm();

    const onSubmit = async (data) => {
      try {
        const modifiedData = {
          ...data
        };

        setLoading(true); // to avoid multiple submission
        // handle captcha
        const captchaToken = recaptchaRef.current.getValue();
        recaptchaRef.current.reset();
        const response = await forgot(modifiedData, captchaToken);
        setLoading(false);

        if (response.status == 200) {
          setShowValidate(true);
          reset();
        }
      } catch (err) {
        if (!err ? .response) {
          setSubmitError("No response from server");
        } else if (err.response ? .status == 400) {
          setSubmitError(
            "Missing email or reCaptcha has not been completed"
          );
        } else {
          setSubmitError("Trouble processing request, please try again");
        }
        setLoading(false);
      }
    };

    const onError = async () => {
      // console.log("Func: onError, File: ForgotPage.js");
    };

    // console.log(errors);

    return ( <
      AuthorizationPage >
      <
      div className = "flex flex-col justify-center items-center bg-white dark:bg-slate-800 w-96 py-8 rounded-lg shadow-lg" >
      <
      img src = {
        logo
      }
      className = "w-24 mb-12" > < /img> <
      h3 className = "pb-8 text-xl font-medium text-gray-900 dark:text-white" >
      Forgot Password <
      /h3> <
      form className = "flex flex-col gap-4 w-4/5"
      onSubmit = {
        handleSubmit(onSubmit, onError)
      } >
      {
        /* Error handling */ } {
        submitError !== "" ? ( <
          Alert color = "failure" > {
            submitError
          } < /Alert>
        ) : null
      }

      {
        showValidate && < Validate email = {
          email
        }
        />}

        {
          /* Email */ } <
        div >
          <
          div className = "mb-2 block" >
          <
          Label htmlFor = "email1"
        value = "Your email" / >
          <
          /div> <
          TextInput
        id = "email1"
        type = "email"
        color = {
          errors.email ? "failure" : null
        }
        placeholder = "Enter valid email address"
        helperText = {
          errors.email && errors.email.type === "required" ?
          "Email is required" :
            errors.email && errors.email.type === "pattern" ?
            "Enter valid email ID" :
            null
        }
        required = {
          true
        } {
          ...register("email", {
            required: true,
            pattern: /^[^@ ]+@[^@ ]+\.[^@ .]{2,}$/,
          })
        }
        onChange = {
          (event) => setEmail(event.target.value)
        }
        /> <
        /div>

        <
        ReCAPTCHA
        ref = {
          recaptchaRef
        }
        sitekey = "6LeiabMoAAAAABXAS4RtgDPXD2lbLH5lB2tydE0L" /
          >

          <
          Button type = "submit"
        disabled = {
          loading
        }
        className = "mt-4" > {
            loading ? ( <
              >
              <
              Spinner aria - label = "Left-aligned spinner example"
              size = "xs" / >
              <
              span className = "pl-3" > Submitting < /span> <
              />
            ) : (
              "Submit"
            )
          } <
          /Button> <
          /form> <
          /div> <
          /AuthorizationPage>
      );
    };

    export default ForgotPage;