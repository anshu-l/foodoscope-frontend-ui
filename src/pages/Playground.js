import Navigation from "../components/Navigation";
import { Spinner } from "flowbite-react";
import PlaygroundModal from "../modals/PlaygroundModal";
import recipeDB_logo from "../assets/recipeDB_logo.png";
import flavorDB_logo from "../assets/flavorDB_logo.png";
import sustainableDB_logo from "../assets/sustainableDB_logo.png";

export default function Playground() {
  const db_cards = {
    recipeDB: {
      name: "RecipeDB",
      short_description: "118,000+ recipes from across the globe.",
      image: recipeDB_logo,
      route: "recipedb",
    },
    flavorDB: {
      name: "FlavorDB",
      short_description: "Flavor profiles of ~1,000 natural ingredients.",
      image: flavorDB_logo,
      route: "flavordb",
    },
    // SustainableDB: {
    //     name: "Sustainable DB",
    //     short_description: "Description not available",
    //     image: sustainableDB_logo,
    //     route: "sustainabledb",
    // },
    // RecipeDB2: {
    //     name: "Recipe DB 2.0",
    //     short_description: "Description not available",
    //     image: recipeDB_logo,
    //     route: "recipedb2",
    // },
    // FlavorDB2: {
    //     name: "Flavor DB 2.0",
    //     short_description: "Description not available",
    //     image: flavorDB_logo,
    //     route: "flavordb2",
    // },
    // DietRx: {
    //     name: "DietRx DB",
    //     short_description: "Description not available",
    //     image: flavorDB_logo,
    //     route: "DietRx",
    // }
  };

  return (
    <div className="flex flex-col w-full h-full min-h-screen dark:bg-gray-900 bg-[conic-gradient(at_top,_var(--tw-gradient-stops))] from-rose-100 to-teal-100 dark:from-slate-900 dark:to-slate-800">
      <Navigation stay={true} />
      <div className="bg-white dark:bg-gray-900 pl-0 xl:pl-8 xl:pr-8 mx-20 my-32">
        <div className="container px-6 py-12 mx-auto">
          <h1 className="text-2xl text-center md:text-start font-semibold text-gray-800 capitalize lg:text-3xl dark:text-white">
            Playground
          </h1>
          <p className="mt-4 text-gray-500 xl:mt-6 dark:text-gray-300 text-center md:text-start">
            Experiment, explore, and integrate a wide range of APIs for traditional recipes, nutrition data, flavor molecules, health correlations, and carbon footprints of natural ingredients.
          </p>
          {Object.keys(db_cards).length === 0 ? (
            <div className="flex items-center justify-center w-full h-48">
              <Spinner aria-label="Loading..." size="lg" />
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-8 lg:mt-12">
              {Object.values(db_cards).map((db, index) => (
                <PlaygroundModal
                  key={index}
                  name={db.name}
                  short_description={db.short_description}
                  imageUrl={db.image}
                  route={db.route}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}