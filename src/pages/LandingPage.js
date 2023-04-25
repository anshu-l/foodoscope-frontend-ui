import React, { useEffect, useState } from "react";
import Navigation from "../components/Navigation";
import fullLogo from "../assets/cosylab_logo_full.png";
import { useForm, ValidationError } from "@formspree/react";
import { Alert, Spinner } from "flowbite-react";
import { Link, animateScroll as scroll } from "react-scroll";
import { TypeAnimation } from "react-type-animation";
import axios from "../api/axios";
import { useAuth } from "../context/AuthContext";
import ApiInfoModal from "../modals/ApiInfoModal";

export default function LandingPage() {
  // REACT HOOKS
  const [state, handleSubmit] = useForm("mvonvblz");
  const [apisList, setApisList] = useState([]);
  const [pricePerToken, setPricePerToken] = useState(0);
  const { getToken, getProfile, logout } = useAuth();

  // FUNCITONS
  const fetchApiList = async () => {
    // fetches the list of apis
    const result = await axios.get("/apis/list").catch(async (error) => {
      if (error.response.status === 401) {
        logout();
      } else {
        console.log("Unable to fetch APIs");
      }
    });

    setApisList(result.data.apis);
    setPricePerToken(parseInt(result.data.pricePerToken));
  };

  // USE EFFECT FUNCITON
  useEffect(() => {
    fetchApiList();
  }, []);

  //TODO Add loading in API list
  return (
    <main className="min-h-screen flex flex-col">
      <Navigation stay={false} />
      {/* <Parallax> */}
      <section className="w-full bg-fixed bg-center bg-cover h-[44rem] bg-[url('assets/hero_background.jpg')]">
        <div className="flex items-center justify-center w-full h-full bg-gray-900/60">
          <div className="text-center">
            <h1 className="text-3xl mt-24 font-semibold text-white lg:text-4xl">
              Revolutionizing How You Think About{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-red-500 to-yellow-500 animate-text">
                <TypeAnimation
                  sequence={[
                    "Food",
                    2000,
                    "Recipe",
                    2000,
                    "Nutrition",
                    2000,
                    "Flavor",
                    2000,
                  ]}
                  repeat={Infinity}
                />
              </span>
            </h1>
            <p className="mt-4 text-xl text-white">
              With CoSyLab API's for Computational Gastronomy
            </p>
            <Link to="about" smooth={true}>
              <button
                type="button"
                class="text-white rounded-full px-5 py-2 mt-8 text-lg font-medium bg-gradient-to-r from-red-500 via-red-500 to-red-800 transition-colors duration-300 transform hover:bg-gradient-to-br focus:ring-4 focus:outline-none focus:ring-red-300 dark:focus:ring-red-800 text-center mr-2 mb-2"
              >
                Explore
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* About section */}
      <section id="about" className="bg-white dark:bg-gray-900">
        <div className="container px-6 py-12 mx-auto">
          <h1 className="text-2xl text-center md:text-start font-semibold text-gray-800 capitalize lg:text-3xl dark:text-white">
            explore our set of <br /> awesome{" "}
            <span className="underline decoration-orange-500">API's</span>
          </h1>
          <p className="mt-4 text-gray-500 xl:mt-6 dark:text-gray-300 text-center md:text-start">
            We provide you with comprehensive and up to date API's to carter to
            your varying research needs
          </p>
          {apisList.length == 0 ? (
            <div className="flex items-center justify-center w-full h-48">
              <Spinner aria-label="Left-aligned spinner example" size="lg" />
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-8 mt-8 xl:mt-12 xl:gap-12 md:grid-cols-3">
              {apisList.map((api) => (
              <ApiInfoModal
                key={api._id}
                name={api.name}
                description={api.description}
                imageUrl={api.imageUrl}
                pricePerToken={api.pricePerToken}
                link={api.link}
                subapis={api.subapis}
              />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Pricing */}
      <section
        id="pricing"
        className="py-8 bg-gradient-to-l from-white via-orange-50 to-orange-200 dark:bg-gradient-to-l dark:from-gray-900 dark:via-gray-900 dark:to-blue-900"
      >
        <div className="container px-6 pt-8 py-16 mx-auto">
          <div className="xl:items-center xl:-mx-8 xl:flex">
            <div className="flex flex-col items-center xl:items-start xl:mx-8">
              <h1 className="text-2xl text-center md:text-start font-semibold text-gray-800 capitalize lg:text-3xl dark:text-white">
                Start from{" "}
                <span className="underline decoration-orange-500">free</span>
              </h1>
              <p className="mt-4 text-gray-500 xl:mt-6 dark:text-gray-300 text-center md:text-start">
                Start with generous amount free tokens. If you need more tokens,{" "}
                <br /> you can simply pay-as-you-go with our flexible pricing
                plans!
              </p>
              <p className="mt-4 text-gray-500 xl:mt-6 dark:text-gray-300 text-center md:text-start">
                If your institute interested in{" "}
                <span className="text-blue-500 font-medium">
                  educational plans
                </span>{" "}
                <br /> contact us for more info.
              </p>
            </div>
            <div className="flex-1 xl:mx-8">
              <div className="mt-8 space-y-8 md:-mx-4 md:flex md:items-center md:justify-center md:space-y-0 xl:mt-0">
                <div className="transition ease-in-out duration-300 hover:scale-105 hover:shadow-lg bg-white dark:bg-gray-900 dark:shadow-black/50 max-w-sm mx-auto border rounded-lg md:mx-4 dark:border-gray-700 hover:cursor-pointer">
                  <div className="p-6">
                    <h1 className="text-xl font-bold text-blue-500 capitalize lg:text-2xl">
                      Basic
                    </h1>
                    <p className="mt-4 text-gray-500 dark:text-gray-300">
                      Every user who registers on our platform is automatically
                      enrolled in the Basic plan, which comes with a set number
                      of tokens.
                    </p>
                    <h2 className="mt-4 text-2xl font-semibold text-gray-700 sm:text-3xl dark:text-gray-300">
                      Free
                    </h2>
                    <p className="mt-1 text-gray-500 dark:text-gray-300">
                      Just signup on our platform
                    </p>
                  </div>
                </div>

                <div className="transition ease-in-out duration-300 hover:scale-105 hover:shadow-lg bg-white dark:bg-gray-900 dark:shadow-black/50 max-w-sm mx-auto border rounded-lg md:mx-4 dark:border-gray-700 hover:cursor-pointer">
                  <div className="p-6">
                    <h1 class="animate-text text-xl capitalize lg:text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-l from-violet-500 to-orange-300">
                      Premium
                    </h1>
                    <p className="mt-4 text-gray-500 dark:text-gray-300">
                      If you need more tokens than what the Basic plan offers,
                      upgrade to our pay-as-you-go model Advanced plan.
                    </p>
                    <h2 className="mt-4 text-2xl font-semibold text-gray-700 sm:text-3xl dark:text-gray-300">
                      Rs. {pricePerToken}{" "}
                      <span className="text-base font-medium">per token</span>
                    </h2>
                    <p className="mt-1 text-gray-500 dark:text-gray-300">
                      Purchase as many tokens as you like
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="bg-white dark:bg-gray-900">
        <div className="container px-6 py-12 mx-auto">
          <div className="lg:flex lg:items-center lg:-mx-6">
            <div className="lg:w-1/2 lg:mx-6">
              <h1 className="text-2xl text-center md:text-start font-semibold text-gray-800 capitalize lg:text-3xl dark:text-white">
                Contact us for more{" "}
                <span className="underline decoration-orange-500">Info</span>
              </h1>
              <p className="mt-4 text-gray-500 xl:mt-6 dark:text-gray-300 text-center md:text-start">
                We would love to hear what you have to say about us! Reach out
                to us through this contact form, or visit us at our physical
                location!
              </p>
              <div className="mt-6 flex flex-col items-center md:items-start text-center md:text-left space-y-8 md:mt-8">
                <p className="flex flex-col md:flex-row items-center md:items-start -mx-2 gap-2 md:gap-0">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-6 h-6 mx-2 text-orange-500 dark:text-orange-400"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    stroke-width="2"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                    />
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  </svg>
                  <span className="mx-2 text-gray-700 w-52 dark:text-gray-400">
                    RnD Block, IIIT Delhi, Near Govindpuri Metro Station
                  </span>
                </p>
              </div>
            </div>

            <div className="mt-8 lg:w-1/2 lg:mx-6">
              <div className="transition ease-in-out duration-300 hover:scale-105 hover:shadow-lg w-full px-6 py-10 mx-auto overflow-hidden bg-white rounded-lg border dark:border-gray-700 dark:bg-gray-900 lg:max-w-xl shadow-gray-300/50 dark:shadow-black/50">
                <h1 className="text-lg font-medium text-gray-700">
                  What do you want to ask
                </h1>
                <form className="mt-6" onSubmit={handleSubmit}>
                  <div className="flex-1">
                    <label
                      htmlFor="name"
                      className="block mb-2 text-sm text-gray-600 dark:text-gray-200"
                    >
                      Full Name
                    </label>
                    <input
                      id="name"
                      type="name"
                      name="name"
                      placeholder="Tell us your name"
                      className="block w-full px-5 py-3 mt-2 text-gray-700 placeholder-gray-400 bg-white border border-gray-200 rounded-md dark:placeholder-gray-600 dark:bg-gray-900 dark:text-gray-300 dark:border-gray-700 focus:border-blue-400 dark:focus:border-blue-400 focus:ring-blue-400 focus:outline-none focus:ring focus:ring-opacity-40"
                    />
                  </div>
                  <div className="flex-1 mt-6">
                    <label
                      htmlFor="email"
                      className="block mb-2 text-sm text-gray-600 dark:text-gray-200"
                    >
                      Email address
                    </label>
                    <input
                      id="email"
                      type="email"
                      name="email"
                      placeholder="example@mail.com"
                      className="block w-full px-5 py-3 mt-2 text-gray-700 placeholder-gray-400 bg-white border border-gray-200 rounded-md dark:placeholder-gray-600 dark:bg-gray-900 dark:text-gray-300 dark:border-gray-700 focus:border-blue-400 dark:focus:border-blue-400 focus:ring-blue-400 focus:outline-none focus:ring focus:ring-opacity-40"
                    />
                    <ValidationError
                      prefix="Email"
                      field="email"
                      errors={state.errors}
                    />
                  </div>
                  <div className="w-full mt-6">
                    <label
                      htmlFor="message"
                      className="block mb-2 text-sm text-gray-600 dark:text-gray-200"
                    >
                      Message
                    </label>
                    <textarea
                      className="block w-full h-32 px-5 py-3 mt-2 text-gray-700 placeholder-gray-400 bg-white border border-gray-200 rounded-md md:h-48 dark:placeholder-gray-600 dark:bg-gray-900 dark:text-gray-300 dark:border-gray-700 focus:border-blue-400 dark:focus:border-blue-400 focus:ring-blue-400 focus:outline-none focus:ring focus:ring-opacity-40"
                      placeholder="Write your message here"
                      defaultValue={""}
                      id="message"
                      name="message"
                    />
                    <ValidationError
                      prefix="Message"
                      field="message"
                      errors={state.errors}
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={state.submitting}
                    className="w-full px-6 py-3 mt-6 text-sm font-medium tracking-wide text-white capitalize transition-colors duration-300 transform bg-blue-500 rounded-md hover:bg-blue-400 focus:outline-none focus:ring focus:ring-blue-300 focus:ring-opacity-50"
                  >
                    get in touch
                  </button>
                </form>

                {state.succeeded && (
                  <Alert color="success" className="mt-6">
                    <span>Your message was sent successfully!</span>
                  </Alert>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-gray-50 dark:bg-gray-800">
        <div className="container flex flex-col items-center justify-between px-6 py-16 mx-auto space-y-4 sm:space-y-0 sm:flex-row">
          <a href="https://cosylab.iiitd.edu.in/">
            <img
              className="w-auto h-7"
              src={fullLogo}
              alt="CoSyLab IIIT Delhi logo"
            />
          </a>
          <p className="text-sm text-gray-600 dark:text-gray-300">
            Made with ❤️ at CoSyLab, IIIT Delhi
          </p>
        </div>
      </footer>
    </main>
  );
}
