// ExploreSection

import { Spinner, useThemeMode } from "flowbite-react";
import ApiInfoModal from "../../modals/ApiInfoModal";
import recipeDB_logo from "../../assets/recipeDB_logo.png";
import flavorDB_logo from "../../assets/flavorDB_logo.png";
import sustainableDB_logo from "../../assets/sustainableDB_logo.png";
import { motion } from "framer-motion";
import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import { Pagination, Navigation, Autoplay } from "swiper/modules";
import { ArrowLeftCircle, ArrowRightCircle } from "lucide-react";






//add apisList parameter when fetching data from backend
export default function ExploreSection({ content }) {
  const apisList = [
    { _id: "1", name: "recipeDB", subapis: [] },
    { _id: "2", name: "flavorDB", subapis: [] },
    { _id: "3", name: "sustainableDB", subapis: [] },
    { _id: "4", name: "dietRxDB", subapis: [] },
  ];


  useEffect(() => {
    AOS.init({
      duration: 700,      // animation duration
      offset: 100,        // trigger point from the top
      once: true,         // animate only once
      easing: 'ease-in-out',
    });
  }, []);

  const temp_api_data = {
    recipeDB: {
      short_description: "118,000+ recipes from across the globe.",
      long_description:
        "Ingredient composition, quantities, nutrition profiles, cuisines, and other attributes of over 118,000 recipes from 26 world regions.",
      image: recipeDB_logo,
      link: "https://documenter.getpostman.com/view/25274592/2s93ecvVAd",
    },
    flavorDB: {
      short_description: "Flavor profiles of ~1,000 natural ingredients.",
      long_description:
        "Flavor molecule constitution, taste/odor profiles, nomenclatures, and chemical descriptors of 934 natural ingredients across 36 categories.",
      image: flavorDB_logo,
      link: "",
    },
    sustainableDB: {
      short_description: "Environmental impact metrics for 500+ foods.",
      long_description:
        "Detailed data on carbon footprint, water usage, and sustainability indexes for hundreds of food products to promote eco-conscious choices.",
      image: sustainableDB_logo,
      link: "#",
    },
    dietRxDB: {
      short_description: "Food-based recommendations for 100+ diseases.",
      long_description:
        "A curated database connecting dietary ingredients and food items with clinical evidence for therapeutic use across various health conditions.",
      image: flavorDB_logo,
      link: "#",
    },
  };


  return (

    <section id="about" className="bg-white dark:bg-gray-900 pl-0 xl:pl-10">

      <div className="container px-6 py-12 mx-auto">
        <div data-aos="fade-up">

          <h1
            data-aos="fade-right"
            className="text-2xl text-center md:text-start font-semibold text-gray-800 capitalize lg:text-3xl dark:text-white"
          >
            {content.explore.heading}
          </h1>


          <p className="mt-4 text-gray-500 xl:mt-6 dark:text-gray-300 text-center md:text-start">
            {content.explore.subheading}
          </p>
          <div className="flex justify-end items-center gap-4 mt-6">
            <button className="swiper-button-prev-custom text-gray-700 dark:text-white hover:text-primary transition">
              <ArrowLeftCircle size={32} />
            </button>
            <button className="swiper-button-next-custom text-gray-700 dark:text-white hover:text-primary transition">
              <ArrowRightCircle size={32} />
            </button>
          </div>

          {apisList.length == 0 ? (
            <div className="flex items-center justify-center w-full h-48">
              <Spinner aria-label="Left-aligned spinner example" size="lg" />
            </div>

          ) : (
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-900/10 to-indigo-900/10 z-0 rounded-2xl blur-lg"></div>

              <Swiper
                spaceBetween={30}
                grabCursor={true}
                pagination={{ clickable: true }}
                navigation={{
                  prevEl: ".swiper-button-prev-custom",
                  nextEl: ".swiper-button-next-custom",
                }}
                simulateTouch={true}
                allowTouchMove={true}
                loop={true}
                autoplay={{
                  delay: 1000,
                  // disableOnInteraction: true,
                }}
                breakpoints={{
                  640: { slidesPerView: 1 },
                  768: { slidesPerView: 2 },
                  1024: { slidesPerView: 3 },
                }}
                modules={[Pagination, Navigation, Autoplay]}
                className="mt-8 lg:mt-12 pb-16 relative z-10"
              >
                {apisList.map((api, index) => {
                  const data = temp_api_data[api.name];
                  if (!data) return null; // safeguard in case api.name doesn't match

                  return (
                    <SwiperSlide key={api._id} className="pt-4 overflow-visible">
                      <div data-aos="fade-up" data-aos-delay={index * 150}>
                        <ApiInfoModal
                          name={api.name}
                          short_description={data.short_description}
                          long_description={data.long_description}
                          imageUrl={data.image}
                          link={data.link}
                          subapis={api.subapis}
                        />
                      </div>
                    </SwiperSlide>
                  );
                })}

              </Swiper>
            </div>
          )}
        </div>
        <motion.a
  href="/playground"
  // target="_blank"
  rel="noopener noreferrer"
  className="inline-flex items-center gap-2 mt-8 px-5 py-2.5 text-sm font-medium text-slate-100 bg-gradient-to-r from-indigo-500 to-blue-500 rounded-full shadow-lg hover:shadow-blue-500/40 transition duration-300"
  whileHover={{ x: 6, scale: 1.05 }}
  whileTap={{ scale: 0.95 }}
>
  Try it now
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className="w-4 h-4"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M17 8l4 4m0 0l-4 4m4-4H3"
    />
  </svg>
</motion.a>



      </div>
    </section>
  );
}
