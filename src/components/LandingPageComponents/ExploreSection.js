// ExploreSection

import { Spinner, useThemeMode, Modal } from "flowbite-react";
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
  const [showDietRxModal, setShowDietRxModal] = useState(false);
  const [showRecipeDBModal, setShowRecipeDBModal] = useState(false);
  const [showSustainableFoodDBModal, setShowSustainableFoodDBModal] = useState(false);
  const [showFlavorDBModal, setShowFlavorDBModal] = useState(false);

  // RecipeDB API data for the modal
  const recipeDBData = {
    name: "RecipeDB",
    short_description: "118,000+ recipes from across the globe",
    long_description: "Ingredient composition, quantities, nutrition profiles, cuisines, and other attributes of over 118,000 recipes from 26 world regions.",
    imageUrl: recipeDB_logo,
    link: "#",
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
      { name: "recipe-Day-category" }
    ],
    comingSoon: false
  };

  // FlavorDB API data for the modal
  const flavorDBData = {
    name: "FlavorDB",
    short_description: "Flavors of 24,000+ natural ingredients",
    long_description: "Flavor molecule constitution, taste/odor profiles, nomenclatures, and chemical descriptors of 934 natural ingredients across 36 categories.",
    imageUrl: flavorDB_logo,
    link: "#",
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
      { name: "by-entity-alias-readable" }
    ],
    comingSoon: false
  };

  // SustainableFoodDB API data for the modal
  const sustainableFoodDBData = {
    name: "SustainableFoodDB",
    short_description: "Environmental impact of 500+ foods",
    long_description: "Detailed data on carbon footprint, water usage, and sustainability indexes for hundreds of food products to promote eco-conscious choices.",
    imageUrl: sustainableDB_logo,
    link: "#",
    subapis: [
      { name: "search" },
      { name: "by-ingredient" },
      { name: "recipe/{id}" },
      { name: "ingredient-cf" },
      { name: "carbon-footprint-sum" },
      { name: "carbon-footprint" },
      { name: "{name}/carbon-footprint-name" }
    ],
    comingSoon: true
  };

  // DietRx API data for the modal
  const dietRxData = {
    name: "DietRx",
    short_description: "Personalized food recommendations for 100+ diseases and health conditions",
    long_description: "A curated database connecting dietary ingredients and food items with clinical evidence for therapeutic use across various health conditions.",
    imageUrl: dietRx_logo,
    link: "#",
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
      { name: "disease/{diseaseName}" }
    ],
    comingSoon: true
  };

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
      image: sustainableDB_logo,
      bgColor: "bg-[#BDE958]",   // 👈 solid custom background
      textColor: "text-black",   // 👈 black text for contrast
      accentColor: "bg-black",   // 👈 adjust accent if you want
      comingSoon: true,
      link: "#"
    },
    {
      id: "dietrxdb",
      name: "DietRx",
      description: "Food recommendations for 100+ diseases",
      image: dietRx_logo,
      bgColor: "bg-gradient-to-br from-purple-500 to-pink-500",
      textColor: "text-white",
      accentColor: "bg-purple-600",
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
    <section id="about" className="bg-white py-20">
      <div className="container px-5 mx-auto" style={{ maxWidth: '1440px' }}>
        <div data-aos="fade-up">
          {/* Header Section - Pixel Perfect Match */}
          <div className="flex items-center justify-center gap-7 mb-20">
            {/* Left side: Heading */}
            <h1 
              className="font-bold text-[#213d34] whitespace-nowrap"
              style={{ 
                fontFamily: "'Sometype Mono', monospace",
                fontSize: '55px',
                lineHeight: 'normal',
                letterSpacing: 'normal'
              }}
            >
              Explore APIs
            </h1>

            {/* Divider Line - Rotated */}
            <div className="relative" style={{ width: '100px', height: '50px' }}>
              <div 
                className="absolute bg-[#213d34]" 
                style={{ 
                  width: '100px', 
                  height: '2px',
                  top: '50%',
                  left: '0',
                  transform: 'rotate(-60deg)',
                  transformOrigin: 'left center'
                }}
              />
            </div>

            {/* Right side: Description */}
            <p 
              className="text-[#213d34] max-w-[529px]"
              style={{ 
                fontFamily: "'DM Sans', sans-serif",
                fontSize: '22px',
                lineHeight: 'normal',
                fontWeight: '400'
              }}
            >
              Extensive APIs for traditional recipes, nutrition profiles, flavor molecules of natural ingredients, health associations, and carbon footprints.
            </p>
          </div>


          {/* API Cards Grid - Pixel Perfect Match to Figma */}
          <div className="flex flex-col gap-10 items-center">
            {/* First Row - RecipeDB and FlavorDB */}
            <div className="flex gap-10 w-full justify-center">
              {/* RecipeDB Card - White Background */}
              <motion.div
                data-aos="fade-up"
                className="bg-white border-[3px] border-[#191a23] rounded-[45px] p-[50px] flex items-center justify-between overflow-hidden cursor-pointer"
                style={{ width: '600px' }}
                whileHover={{ y: -5 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setShowRecipeDBModal(true)}
              >
                {/* Left Content */}
                <div className="flex flex-col gap-[93px]">
                  {/* Heading */}
                  <div className="flex flex-col gap-0">
                    <div className="bg-white px-[7px] rounded-[7px]">
                      <p className="font-medium text-[30px] text-black" style={{ fontFamily: "'Jost', sans-serif" }}>
                        RecipeDB
                      </p>
                    </div>
                    <div className="bg-white px-[7px] rounded-[7px]">
                      <p className="font-medium text-[18px] text-black leading-normal" style={{ fontFamily: "'DM Sans', sans-serif" }}>
                        118,000+ recipes from<br/>across the globe
                      </p>
                    </div>
                  </div>
                  {/* Learn More Link */}
                  <div className="flex items-center gap-[15px]">
                    <div className="w-[41px] h-[41px] rounded-full bg-[#191a23] flex items-center justify-center">
                      <ArrowRight className="w-5 h-5 text-[#BDE958] -rotate-45" />
                    </div>
                    <p className="font-normal text-[20px] text-black leading-[28px]" style={{ fontFamily: "'DM Sans', sans-serif" }}>
                      Learn more
                    </p>
                  </div>
                </div>
                {/* Right Image */}
                <div className="w-[210px] h-[170px] flex items-center justify-center">
                  <img src={recipeDB_logo} alt="RecipeDB" className="w-[210px] h-auto object-contain" />
                </div>
              </motion.div>

              {/* FlavorDB Card - Green Background */}
              <motion.div
                data-aos="fade-up"
                data-aos-delay="100"
                className="bg-[#BDE958] border-[3px] border-[#191a23] rounded-[45px] p-[50px] flex items-center justify-between overflow-hidden cursor-pointer"
                style={{ width: '600px' }}
                whileHover={{ y: -5 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setShowFlavorDBModal(true)}
              >
                {/* Left Content */}
                <div className="flex flex-col gap-[93px]">
                  {/* Heading */}
                  <div className="flex flex-col gap-0">
                    <div className="bg-white px-[7px] rounded-[7px]">
                      <p className="font-medium text-[30px] text-black" style={{ fontFamily: "'Jost', sans-serif" }}>
                        FlavorDB
                      </p>
                    </div>
                    <div className="bg-white px-[7px] rounded-[7px]">
                      <p className="font-medium text-[18px] text-black leading-normal" style={{ fontFamily: "'DM Sans', sans-serif" }}>
                        Flavors of 24,000+<br/>natural ingredients
                      </p>
                    </div>
                  </div>
                  {/* Learn More Link */}
                  <div className="flex items-center gap-[15px]">
                    <div className="w-[41px] h-[41px] rounded-full bg-[#191a23] flex items-center justify-center">
                      <ArrowRight className="w-5 h-5 text-[#BDE958] -rotate-45" />
                    </div>
                    <p className="font-normal text-[20px] text-black leading-[28px]" style={{ fontFamily: "'DM Sans', sans-serif" }}>
                      Learn more
                    </p>
                  </div>
                </div>
                {/* Right Image */}
                <div className="w-[210px] h-[210px] rounded-[30px] overflow-hidden bg-white flex items-center justify-center">
                  <img src={flavorDB_logo} alt="FlavorDB" className="w-full h-full object-cover" />
                </div>
              </motion.div>
            </div>

            {/* Second Row - SustainableFoodDB and DietRxDB */}
            <div className="flex gap-10 w-full justify-center">
              {/* SustainableFoodDB Card - Green Background */}
              <motion.div
                data-aos="fade-up"
                data-aos-delay="200"
                className="bg-[#BDE958] border-[3px] border-[#191a23] rounded-[45px] p-[50px] flex items-center justify-between overflow-hidden cursor-pointer"
                style={{ width: '600px' }}
                whileHover={{ y: -5 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setShowSustainableFoodDBModal(true)}
              >
                {/* Left Content */}
                <div className="flex flex-col gap-[93px]">
                  {/* Heading */}
                  <div className="flex flex-col gap-0">
                    <div className="bg-white px-[7px] rounded-[7px]">
                      <p className="font-medium text-[30px] text-black" style={{ fontFamily: "'Jost', sans-serif" }}>
                        SustainableFoodDB
                      </p>
                    </div>
                    <div className="bg-white px-[7px] rounded-[7px]">
                      <p className="font-medium text-[18px] text-black leading-normal" style={{ fontFamily: "'DM Sans', sans-serif" }}>
                        Environmental impact<br/>of 500+ foods
                      </p>
                    </div>
                  </div>
                  {/* Coming Soon */}
                  <div className="flex items-center gap-[15px]">
                    <p className="font-normal text-[20px] text-black leading-[28px]" style={{ fontFamily: "'DM Sans', sans-serif" }}>
                      Coming Soon
                    </p>
                  </div>
                </div>
                {/* Right Image */}
                <div className="w-[210px] h-[210px] rounded-[30px] overflow-hidden bg-white flex items-center justify-center">
                  <img src={sustainableDB_logo} alt="SustainableFoodDB" className="w-full h-full object-cover" />
                </div>
              </motion.div>

              {/* DietRxDB Card - Dark Background */}
              <motion.div
                data-aos="fade-up"
                data-aos-delay="300"
                className="bg-[#191a23] border-[3px] border-[#191a23] rounded-[45px] p-[50px] flex items-center justify-between overflow-hidden cursor-pointer"
                style={{ width: '600px' }}
                whileHover={{ y: -5 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setShowDietRxModal(true)}
              >
                {/* Left Content */}
                <div className="flex flex-col gap-[93px]">
                  {/* Heading */}
                  <div className="flex flex-col gap-0">
                    <div className="bg-[#fefdfd] px-[7px] rounded-[7px]">
                      <p className="font-medium text-[30px] text-black" style={{ fontFamily: "'Jost', sans-serif" }}>
                        DietRxDB
                      </p>
                    </div>
                    <div className="bg-[#fefdfd] px-[7px] rounded-[7px]">
                      <p className="font-medium text-[18px] text-black leading-normal" style={{ fontFamily: "'DM Sans', sans-serif" }}>
                        Food recommendations<br/>for 100+ diseases
                      </p>
                    </div>
                  </div>
                  {/* Coming Soon */}
                  <div className="flex items-center gap-[15px]">
                    <p className="font-normal text-[20px] text-white leading-[28px]" style={{ fontFamily: "'DM Sans', sans-serif" }}>
                      Coming Soon
                    </p>
                  </div>
                </div>
                {/* Right Image */}
                <div className="w-[170px] h-[170px] rounded-[30px] overflow-hidden flex items-center justify-center">
                  <img src={dietRx_logo} alt="DietRxDB" className="w-full h-full object-cover" />
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>

      {/* DietRx Modal */}
      <Modal
        show={showDietRxModal}
        onClose={() => setShowDietRxModal(false)}
        size="7xl"
        dismissible
        className="backdrop-blur-md"
      >
        <Modal.Body className="p-0 bg-black rounded-lg">
          {/* Close button */}
          <button
            onClick={() => setShowDietRxModal(false)}
            className="absolute top-4 right-4 text-white hover:text-gray-300 transition-colors z-10"
            style={{ fontSize: '40px', lineHeight: '1' }}
          >
            ×
          </button>

          <div className="p-8">
            {/* Title - Center Aligned */}
            <h2 
              className="text-4xl font-bold text-[#BDE958] mb-8 text-center"
              style={{ fontFamily: 'Sometype Mono, monospace' }}
            >
              DietRx
            </h2>

            {/* Two-column layout */}
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
              {/* Left Column - Header Card with Logo & Demo */}
              <div className="lg:col-span-2 space-y-4">
                {/* Header Card with Logo and Title */}
                <div className="rounded-3xl p-6 flex items-center gap-4" style={{ backgroundColor: '#BDE958' }}>
                  <img src={dietRx_logo} alt="DietRx" className="w-16 h-16 rounded-xl bg-white p-2" />
                  <span className="text-2xl font-bold text-gray-800">DietRx API</span>
                </div>

                {/* Demo Card */}
                <div className="bg-white rounded-lg p-6">
                  <h3 className="text-center text-lg font-medium mb-4" style={{ color: '#5a5a5a' }}>
                    Try the demo of DietRx API
                  </h3>
                  <div className="flex justify-center">
                    <button 
                      className="px-6 py-2 rounded-full font-medium flex items-center gap-2 hover:opacity-90 transition-opacity"
                      style={{ backgroundColor: '#BDE958', color: '#2d2d2d' }}
                    >
                      Playground →
                    </button>
                  </div>
                </div>

                {/* Description Card */}
                <div className="bg-white rounded-lg p-5">
                  <p className="text-sm leading-relaxed" style={{ color: '#5a5a5a' }}>
                    {dietRxData.long_description}
                  </p>
                </div>

                {/* Coming Soon Badge (if applicable) */}
                {dietRxData.comingSoon && (
                  <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                    <div className="flex items-center gap-2">
                      <span className="flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-2 w-2 rounded-full bg-yellow-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-yellow-500"></span>
                      </span>
                      <p className="text-sm font-medium text-yellow-800">
                        Coming Soon
                      </p>
                    </div>
                    <p className="text-sm text-yellow-700 mt-1">
                      This API is currently in development. Stay tuned for updates!
                    </p>
                  </div>
                )}
              </div>

              {/* Right Column - API Endpoints */}
              <div className="lg:col-span-3">
                <div className="rounded-lg p-6" style={{ backgroundColor: '#f5f5f5' }}>
                  <h3 className="text-lg font-semibold mb-4" style={{ color: '#5a5a5a' }}>
                    API Endpoints
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5">
                    {dietRxData.subapis.map((api, index) => (
                      <button
                        key={index}
                        className="text-left px-3 py-2 rounded-lg border transition-colors hover:shadow-sm"
                        style={{
                          backgroundColor: '#ffffff',
                          borderColor: '#d0d0d0',
                          color: '#3a3a3a',
                          fontSize: '10px',
                          minHeight: '38px',
                          whiteSpace: 'normal',
                          wordBreak: 'break-word'
                        }}
                      >
                        {api.name}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Modal.Body>
      </Modal>

      {/* RecipeDB Modal */}
      <Modal
        show={showRecipeDBModal}
        onClose={() => setShowRecipeDBModal(false)}
        size="6xl"
        dismissible
      >
        <div className="bg-black rounded-lg overflow-hidden min-h-[600px] relative">
          {/* Close Button - Top Right Corner - White X without background circle */}
          <button
            onClick={() => setShowRecipeDBModal(false)}
            className="absolute top-4 right-4 z-50 text-white hover:text-gray-300 transition-all duration-200"
            aria-label="Close modal"
            style={{ 
              fontSize: '40px',
              lineHeight: '1',
              fontWeight: 'bold',
              background: 'none',
              border: 'none',
              cursor: 'pointer'
            }}
          >
            ×
          </button>

          {/* Header with RecipeDB title on black background */}
          <div className="bg-black px-8 py-8 text-center">
            <h1 
              className="text-5xl font-bold mb-8"
              style={{ 
                color: '#BDE958',
                fontFamily: "'Sometype Mono', monospace"
              }}
            >
              RecipeDB
            </h1>
          </div>

          {/* Main content area - side by side layout */}
          <div className="bg-black px-8 pb-8">
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 h-full">
              
              {/* Left side - Green section with rounded corners (2/5 width) */}
              <div className="lg:col-span-2 space-y-4">
                {/* Logo and title section */}
                <div 
                  className="flex items-center gap-3 p-4 rounded-3xl"
                  style={{ backgroundColor: '#BDE958' }}
                >
                  <div className="bg-white p-2 rounded-full">
                    <img src={recipeDB_logo} alt="RecipeDB" className="w-8 h-8" />
                  </div>
                  <span 
                    className="text-base font-semibold"
                    style={{ 
                      color: '#2d3748',
                      fontFamily: "system-ui, -apple-system, sans-serif"
                    }}
                  >
                    RecipeDB API
                  </span>
                </div>

                {/* Try demo section */}
                <div className="bg-white rounded-3xl p-5">
                  <h3 className="text-base font-semibold text-gray-800 mb-3">
                    Try the demo of RecipeDB API
                  </h3>
                  <button 
                    className="px-5 py-2 rounded-full font-semibold transition-all duration-200 text-sm"
                    style={{ 
                      backgroundColor: '#BDE958',
                      color: '#2d3748'
                    }}
                  >
                    Playground →
                  </button>
                </div>

                {/* Description section */}
                <div className="bg-white rounded-3xl p-5">
                  <p className="text-gray-700 leading-relaxed text-xs">
                    Ingredient composition, quantities, nutrition profiles, cuisines, and other attributes of over 118,000 recipes from 26 world regions.
                  </p>
                </div>
              </div>

              {/* Right side - API Endpoints section (3/5 width) */}
              <div className="lg:col-span-3 bg-white rounded-3xl p-6" style={{ backgroundColor: '#f5f5f5' }}>
                <h3 className="text-base font-semibold mb-5 text-center" style={{ color: '#5a5a5a' }}>
                  API Endpoints
                </h3>
                <div className="grid grid-cols-3 gap-2.5">
                  {recipeDBData.subapis.map((api, index) => (
                    <button
                      key={index}
                      className="px-2 py-2 text-xs border rounded-lg hover:border-gray-400 transition-colors duration-200 text-center"
                      style={{ 
                        minHeight: '38px',
                        fontSize: '10px',
                        lineHeight: '1.3',
                        backgroundColor: '#ffffff',
                        borderColor: '#d0d0d0',
                        color: '#3a3a3a'
                      }}
                      title={api.name}
                    >
                      <span className="break-words">{api.name}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </Modal>

      {/* SustainableFoodDB Modal */}
      <Modal
        show={showSustainableFoodDBModal}
        onClose={() => setShowSustainableFoodDBModal(false)}
        size="7xl"
        dismissible
        className="backdrop-blur-md"
      >
        <Modal.Body className="p-0 bg-black rounded-lg">
          {/* Close button */}
          <button
            onClick={() => setShowSustainableFoodDBModal(false)}
            className="absolute top-4 right-4 text-white hover:text-gray-300 transition-colors z-10"
            style={{ fontSize: '40px', lineHeight: '1' }}
          >
            ×
          </button>

          <div className="p-8">
            {/* Title - Center Aligned */}
            <h2 
              className="text-4xl font-bold text-[#BDE958] mb-8 text-center"
              style={{ fontFamily: 'Sometype Mono, monospace' }}
            >
              SustainableFoodDB
            </h2>

            {/* Two-column layout */}
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
              {/* Left Column - Header Card with Logo & Demo */}
              <div className="lg:col-span-2 space-y-4">
                {/* Header Card with Logo and Title */}
                <div className="rounded-3xl p-6 flex items-center gap-4" style={{ backgroundColor: '#BDE958' }}>
                  <img src={sustainableDB_logo} alt="SustainableFoodDB" className="w-16 h-16 rounded-xl bg-white p-2" />
                  <span className="text-2xl font-bold text-gray-800">SustainableFoodDB API</span>
                </div>

                {/* Demo Card */}
                <div className="bg-white rounded-lg p-6">
                  <h3 className="text-center text-lg font-medium mb-4" style={{ color: '#5a5a5a' }}>
                    Try the demo of SustainableFoodDB API
                  </h3>
                  <div className="flex justify-center">
                    <button 
                      className="px-6 py-2 rounded-full font-medium flex items-center gap-2 hover:opacity-90 transition-opacity"
                      style={{ backgroundColor: '#BDE958', color: '#2d2d2d' }}
                    >
                      Playground →
                    </button>
                  </div>
                </div>

                {/* Description Card */}
                <div className="bg-white rounded-lg p-5">
                  <p className="text-sm leading-relaxed" style={{ color: '#5a5a5a' }}>
                    {sustainableFoodDBData.long_description}
                  </p>
                </div>

                {/* Coming Soon Badge (if applicable) */}
                {sustainableFoodDBData.comingSoon && (
                  <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                    <div className="flex items-center gap-2">
                      <span className="flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-2 w-2 rounded-full bg-yellow-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-yellow-500"></span>
                      </span>
                      <p className="text-sm font-medium text-yellow-800">
                        Coming Soon
                      </p>
                    </div>
                    <p className="text-sm text-yellow-700 mt-1">
                      This API is currently in development. Stay tuned for updates!
                    </p>
                  </div>
                )}
              </div>

              {/* Right Column - API Endpoints */}
              <div className="lg:col-span-3">
                <div className="rounded-lg p-6" style={{ backgroundColor: '#f5f5f5' }}>
                  <h3 className="text-lg font-semibold mb-4" style={{ color: '#5a5a5a' }}>
                    API Endpoints
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5">
                    {sustainableFoodDBData.subapis.map((api, index) => (
                      <button
                        key={index}
                        className="text-left px-3 py-2 rounded-lg border transition-colors hover:shadow-sm"
                        style={{
                          backgroundColor: '#ffffff',
                          borderColor: '#d0d0d0',
                          color: '#3a3a3a',
                          fontSize: '10px',
                          minHeight: '38px',
                          whiteSpace: 'normal',
                          wordBreak: 'break-word'
                        }}
                      >
                        {api.name}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Modal.Body>
      </Modal>

      {/* FlavorDB Modal */}
      <Modal
        show={showFlavorDBModal}
        onClose={() => setShowFlavorDBModal(false)}
        size="7xl"
        dismissible
        className="backdrop-blur-md"
      >
        <Modal.Body className="p-0 bg-black rounded-lg">
          {/* Close button */}
          <button
            onClick={() => setShowFlavorDBModal(false)}
            className="absolute top-4 right-4 text-white hover:text-gray-300 transition-colors z-10"
            style={{ fontSize: '40px', lineHeight: '1' }}
          >
            ×
          </button>

          <div className="p-8">
            {/* Title - Center Aligned */}
            <h2 
              className="text-4xl font-bold text-[#BDE958] mb-8 text-center"
              style={{ fontFamily: 'Sometype Mono, monospace' }}
            >
              FlavorDB
            </h2>

            {/* Two-column layout */}
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
              {/* Left Column - Header Card with Logo & Demo */}
              <div className="lg:col-span-2 space-y-4">
                {/* Header Card with Logo and Title */}
                <div className="rounded-3xl p-6 flex items-center gap-4" style={{ backgroundColor: '#BDE958' }}>
                  <img src={flavorDB_logo} alt="FlavorDB" className="w-16 h-16 rounded-xl bg-white p-2" />
                  <span className="text-2xl font-bold text-gray-800">FlavorDB API</span>
                </div>

                {/* Demo Card */}
                <div className="bg-white rounded-lg p-6">
                  <h3 className="text-center text-lg font-medium mb-4" style={{ color: '#5a5a5a' }}>
                    Try the demo of FlavorDB API
                  </h3>
                  <div className="flex justify-center">
                    <button 
                      className="px-6 py-2 rounded-full font-medium flex items-center gap-2 hover:opacity-90 transition-opacity"
                      style={{ backgroundColor: '#BDE958', color: '#2d2d2d' }}
                    >
                      Playground →
                    </button>
                  </div>
                </div>

                {/* Description Card */}
                <div className="bg-white rounded-lg p-5">
                  <p className="text-sm leading-relaxed" style={{ color: '#5a5a5a' }}>
                    {flavorDBData.long_description}
                  </p>
                </div>
              </div>

              {/* Right Column - API Endpoints */}
              <div className="lg:col-span-3">
                <div className="rounded-lg p-6" style={{ backgroundColor: '#f5f5f5' }}>
                  <h3 className="text-lg font-semibold mb-4" style={{ color: '#5a5a5a' }}>
                    API Endpoints
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5">
                    {flavorDBData.subapis.map((api, index) => (
                      <button
                        key={index}
                        className="text-left px-3 py-2 rounded-lg border transition-colors hover:shadow-sm"
                        style={{
                          backgroundColor: '#ffffff',
                          borderColor: '#d0d0d0',
                          color: '#3a3a3a',
                          fontSize: '10px',
                          minHeight: '38px',
                          whiteSpace: 'normal',
                          wordBreak: 'break-word'
                        }}
                      >
                        {api.name}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Modal.Body>
      </Modal>
    </section>
  );
}