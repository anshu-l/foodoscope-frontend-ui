// ExploreSection

import { Spinner, useThemeMode } from "flowbite-react";
import recipeDB_logo from "../../assets/recipeDB_logo.png";
import flavorDB_logo from "../../assets/flavorDB_logo.png";
import sustainableDB_logo from "../../assets/sustainableDB_logo.png";
import dietRx_logo from "../../assets/dietRx_logo.png";
import { motion } from "framer-motion";
import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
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
        </div>
      </div>
    </section>
  );
}