// ExploreSection

import { Spinner, useThemeMode } from "flowbite-react";
<<<<<<< HEAD
import ApiInfoModal from "../../modals/ApiInfoModal";
=======
>>>>>>> ee72715 (commit on anshl branch)
import recipeDB_logo from "../../assets/recipeDB_logo.png";
import flavorDB_logo from "../../assets/flavorDB_logo.png";
import sustainableDB_logo from "../../assets/sustainableDB_logo.png";
import dietRx_logo from "../../assets/dietRx_logo.png";
import { motion } from "framer-motion";
import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect, useState } from "react";
<<<<<<< HEAD
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import { Pagination, Navigation, Autoplay } from "swiper/modules";
import { ArrowLeftCircle, ArrowRightCircle } from "lucide-react";
import { useAuth } from "../../context/AuthContext"; // Update this import path
=======
import { ArrowRight } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
>>>>>>> ee72715 (commit on anshl branch)
import { useNavigate } from "react-router-dom";

//add apisList parameter when fetching data from backend
export default function ExploreSection({ content }) {
  const { getToken } = useAuth();
  const navigate = useNavigate();
  const [showLoginMessage, setShowLoginMessage] = useState(false);

  const apisList = [
  {
    _id: "1",
    name: "RecipeDB",
   subapis: [
  { name: "recipesinfo" },
  { name: "recipeofday" },
  { name: "recipe-day/with-ingredients-categories" },
  { name: "nutritioninfo" },
  { name: "micronutritioninfo" },
  { name: "recipes/range" },
  { name: "recipes_cuisine/cuisine/{region}" },
  { name: "recipeByTitle" },
  { name: "calories" },
  { name: "region-diet" },
  { name: "recipe-diet" },
  { name: "recipes-by-carbs" },
  { name: "instructions/{recipe_id}" },
  { name: "meal-plan" },
  { name: "ingredients/flavor/{flavor}" },
  { name: "byutensils/utensils" },
  { name: "recipes-method/{method}" },
  { name: "byenergy/energy" },
  { name: "by-ingredients-categories-title" },
  { name: "category" },
  { name: "search-recipe/{id}" },
  { name: "protein-range" },
  { name: "recipe-Day-category" },
],

  },
  {
    _id: "2",
    name: "FlavorDB",
   subapis: [
  { name: "taste-threshold" },
  { name: "synthesis" },
  { name: "by-tradeAssociationGuidelines" },
  { name: "by-naturalOccurrence" },
  { name: "by-nas" },
  { name: "by-jecfa" },
  { name: "by-iofi-categorisation" },
  { name: "by-flNo" },
  { name: "by-fema" },
  { name: "by-einecs" },
  { name: "by-description" },
  { name: "by-coe" },
  { name: "by-coe-approval" },
  { name: "by-aromaThresholdValues" },
  { name: "by-surfaceArea" },
  { name: "by-rotatableBonds" },
  { name: "by-numberOfAtoms" },
  { name: "by-numRings" },
  { name: "by-energy" },
  { name: "by-aromaticRings" },
  { name: "by-aromaticBonds" },
  { name: "by-alogp" },
  { name: "filter-by-weight-range" },
  { name: "filter-by-weight-from" },
  { name: "filter-by-type" },
  { name: "filter-by-hbd-count" },
  { name: "filter-by-hba-count" },
  { name: "by-topologicalPolarSurfaceArea" },
  { name: "by-pubchemId" },
  { name: "by-monoisotopicMass" },
  { name: "by-heavyAtomCount" },
  { name: "by-functionalGroups" },
  { name: "by-flavorProfile" },
  { name: "by-femaFlavorProfile" },
  { name: "by-commonName" },
  { name: "by-natural-source" },
  { name: "by-name-and-category" },
  { name: "by-entity-alias-readable" },
],

  },
  {
    _id: "3",
    name: "SustainableFoodDB",
    subapis: [
  { name: "search" },
  { name: "by-ingredient" },
  { name: "recipe/{id}" },
  { name: "ingredient-cf" },
  { name: "carbon-footprint-sum" },
  { name: "carbon-footprint" },
  { name: "{name}/carbon-footprint-name" },
],

  },
  {
    _id: "4",
    name: "DietRx",
    subapis: [
  { name: "gene-source/{foodName}" },
  { name: "all-details" },
  { name: "all-details/{association}" },
  { name: "disease-chemicals/{foodName}" },
  { name: "food/{foodName}" },
  { name: "publication/{foodName}" },
  { name: "food-interactions/{foodName}" },
  { name: "chemical-details/{foodName}" },
  { name: "chemical-lexicon/{foodName}" },
  { name: "disease/ctd_disease/{foodName}" },
  { name: "disease/diseaselexicon/{foodName}" },
  { name: "disease/publicationsDisease/{diseaseName}" },
  { name: "disease/{diseaseName}" },
],

  },
];



  useEffect(() => {
    AOS.init({
      duration: 700,      // animation duration
      offset: 100,        // trigger point from the top
      once: true,         // animate only once
      easing: 'ease-in-out',
    });
  }, []);

<<<<<<< HEAD
  const temp_api_data = {
    RecipeDB: {
      short_description: "118,000+ recipes from across the globe.",
      long_description:
        "Ingredient composition, quantities, nutrition profiles, cuisines, and other attributes of over 118,000 recipes from 26 world regions.",
      image: recipeDB_logo,
      link: "https://documenter.getpostman.com/view/25274592/2s93ecvVAd",
          comingSoon: false,

    },
    FlavorDB: {
      short_description: "Flavor profiles of ~1,000 natural ingredients.",
      long_description:
        "Flavor molecule constitution, taste/odor profiles, nomenclatures, and chemical descriptors of 934 natural ingredients across 36 categories.",
      image: flavorDB_logo,
      link: "",
          comingSoon: false,

    },
    SustainableFoodDB: {
      short_description: "Environmental impact for 500+ foods.",
      long_description:
        "Detailed data on carbon footprint, water usage, and sustainability indexes for hundreds of food products to promote eco-conscious choices.",
      image: sustainableDB_logo,
      link: "#",
          comingSoon: true,

    },
    DietRx: {
      short_description: "Food recommendations for 100+ diseases.",
      long_description:
        "A curated database connecting dietary ingredients and food items with clinical evidence for therapeutic use across various health conditions.",
      image: dietRx_logo,
      link: "#",
          comingSoon: true,

    },
  };
=======
  const apiCardsData = [
    {
      id: "recipedb",
      name: "RecipeDB",
      description: "118,000+ recipes from across the globe",
      image: recipeDB_logo,
      bgColor: "bg-white",
      textColor: "text-black",
      accentColor: "bg-green-100",
      comingSoon: false,
      link: ""
    },
    {
      id: "flavordb", 
      name: "FlavorDB",
      description: "Flavors of 24,000+ natural ingredients",
      image: flavorDB_logo,
      // bgColor: "bg-gradient-to-br from-green-400 to-green-500",
      // textColor: "text-white",
      // accentColor: "bg-green-600",
      bgColor: "bg-[#BDE958]",   // 👈 solid custom background
      textColor: "text-black",   // 👈 black text for contrast
      accentColor: "bg-black",   // 👈 adjust accent if you want

    
      comingSoon: false,
      link: ""
    },
    
    {
      
      id: "sustainablefooddb",
      name: "SustainableFoodDB",
      description: "Environmental impact of 500+ foods", 
      image: dietRx_logo,
      // bgColor: "bg-gradient-to-br from-gray-800 to-gray-900",
      // // bgColor: "bg-black",
      // textColor: "text-white",
      // accentColor: "bg-gray-700",
      bgColor: "bg-[#BDE958]",   // 👈 solid custom background
      textColor: "text-black",   // 👈 black text for contrast
      accentColor: "bg-black",   // 👈 adjust accent if you want
      comingSoon: true,
      link: "#"
    },
    {
      id: "dietrxdb",
      name: "DietRxDB",
      description: "Food recommendations for 100+ diseases",
      image: sustainableDB_logo,
      bgColor: "bg-gradient-to-br from-gray-800 to-gray-900",   // 👈 solid custom background
      textColor: "text-white",   // 👈 black text for contrast
      accentColor: "bg-black",   // 👈 adjust accent if you want
      comingSoon: true,
      link: "#"
    }
  ];
>>>>>>> ee72715 (commit on anshl branch)

  // Handle the "Try it now" button click
  const handleTryItNowClick = (e) => {
    e.preventDefault();
    
    // Check if user is logged in
    const token = getToken();
    
    if (token && token !== 0) {
      // User is logged in, navigate to playground
      navigate("/playground");
    } else {
      // Show login message
      setShowLoginMessage(true);
      
      // Optional: automatically hide message after some time
      setTimeout(() => {
        setShowLoginMessage(false);
      }, 5000); // Hide after 5 seconds
    }
  };

  return (
<<<<<<< HEAD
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
                  pauseOnMouseEnter: true,
                 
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
                          comingSoon={data.comingSoon}
                        />
                      </div>
                    </SwiperSlide>
                  );
                })}
              </Swiper>
            </div>
          )}
        </div>
        <div className="flex flex-col md:flex-row items-center gap-4 mt-8">
          <motion.button
            onClick={handleTryItNowClick}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-slate-100 bg-gradient-to-r from-indigo-500 to-blue-500 rounded-full shadow-lg hover:shadow-blue-500/40 transition duration-300"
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
          </motion.button>
          
          {showLoginMessage && (
            <motion.span
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-sm text-red-500 dark:text-red-400"
            >
              Please log in to access the playground
            </motion.span>
          )}
=======
    <section id="about" className="bg-white pl-0 xl:pl-10">
      <div className="container px-5 py-12 mx-auto max-w-6xl">
        <div data-aos="fade-up">
          {/* Header Section */}
          <div className="flex items-center justify-center gap-6 mt-16 mb-24">

  {/* Left side: Heading */}
  <h1 className="font-somemono text-5xl font-extrabold">Explore APIs</h1>

  {/* Divider Slash */}
  <span className="text-black text-3xl">/</span>

  {/* Right side: Description */}
  <p className="text-black text-base max-w-2xl leading-relaxed">
    Extensive APIs for traditional recipes, nutrition profiles, flavor molecules 
    of natural ingredients, health associations, and carbon footprints.
  </p>
</div>


          {/* API Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            {apiCardsData.map((card, index) => (
              <motion.div
                key={card.id}
                data-aos="fade-up"
                data-aos-delay={index * 100}
                className={`${card.bgColor} rounded-3xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-200 dark:border-gray-700 relative overflow-hidden group cursor-pointer`}
                whileHover={{ y: -5, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                {/* Background Pattern */}
                <div className="absolute top-0 right-0 w-32 h-32 opacity-10">
                  <div className="w-full h-full rounded-full bg-white transform translate-x-8 -translate-y-8"></div>
                </div>

                {/* Content Container */}
                <div className="relative z-10 flex flex-col h-full">
                  {/* Header with Logo */}
                  <div className="flex items-start justify-between mb-6">
                    {/* <div className={`${card.accentColor} rounded-2xl p-3 inline-block`}>
                      <span className={`${card.textColor} font-bold text-lg`}>
                        {card.name}
                      </span>
                    </div> */}
                    <span className={`${card.textColor} font-bold text-2xl`}>
                    {card.name}
                    </span>


                    {/* <div className="bg-white rounded-2xl p-6 shadow-md"> */}
                    <img 
                      src={card.image} 
                      alt={`${card.name} logo`}
                      className="w-auto h-36 object-cover rounded-2xl"
                    />
                  {/* </div> */}

                  </div>

                  {/* Description */}
                  <p className={`${card.textColor} text-lg font-medium mb-8 flex-grow`}>
                    {card.description}
                  </p>

                  {/* Action Button */}
                  <div className="flex items-center justify-between">
                  {card.comingSoon ? (
    // show Coming Soon
    <span className={`${card.textColor} opacity-80 font-medium`}>
      Coming Soon
    </span>
  ) : (
    // show Learn more button
    <motion.button
      className="group inline-flex items-center gap-2"
      whileHover={{ x: 2, scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={() => {
        if (card.link && card.link !== "#") window.open(card.link, "_blank");
      }}
    >
      <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#111217] shadow-md">
        <ArrowRight className="w-4 h-4 -rotate-45 text-[#BDE958] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </span>
      <span className="text-lg font-medium text-black">Learn more</span>
    </motion.button>
  )}



                  </div>
                </div>
              </motion.div>
            ))
            }
          </div>

          {/* Try It Now Button */}
          <div className="flex flex-col md:flex-row items-center justify-center gap-4">
            <motion.button
              onClick={handleTryItNowClick}
              className="inline-flex items-center gap-2 px-8 py-3 text-lg font-medium text-white bg-gradient-to-r from-indigo-500 to-blue-500 rounded-full shadow-lg hover:shadow-blue-500/40 transition duration-300"
              whileHover={{ x: 6, scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Try it now
              <ArrowRight size={20} />
            </motion.button>
            
            {showLoginMessage && (
              <motion.span
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-sm text-red-500 dark:text-red-400"
              >
                Please log in to access the playground
              </motion.span>
            )}
          </div>
>>>>>>> ee72715 (commit on anshl branch)
        </div>
      </div>
    </section>
  );
}