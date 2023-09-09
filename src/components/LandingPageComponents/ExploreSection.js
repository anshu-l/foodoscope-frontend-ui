import { Spinner } from "flowbite-react";
import ApiInfoModal from "../../modals/ApiInfoModal";

export default function ExploreSection({ content, apisList }) {
  return (
    <section id="about" className="bg-white dark:bg-gray-900 pl-0 xl:pl-10">
      <div className="container px-6 py-12 mx-auto">
        <h1 className="text-2xl text-center md:text-start font-semibold text-gray-800 capitalize lg:text-3xl dark:text-white">
          {content.explore.heading}
        </h1>
        <p className="mt-4 text-gray-500 xl:mt-6 dark:text-gray-300 text-center md:text-start">
          {content.explore.subheading}
        </p>
        {apisList.length == 0 ? (
          <div className="flex items-center justify-center w-full h-48">
            <Spinner aria-label="Left-aligned spinner example" size="lg" />
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-8 lg:mt-12">
            {apisList.map((api) => (
              <ApiInfoModal
                key={api._id}
                name={api.name}
                description={api.description}
                imageUrl={api.imageUrl}
                link={api.link}
                subapis={api.subapis}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
