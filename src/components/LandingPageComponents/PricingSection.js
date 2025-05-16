export default function PricingSection({ content }) {
  return (
    <section
      id="pricing"
      className="py-8 bg-gradient-to-l from-white via-orange-50 to-orange-200 dark:bg-gradient-to-l dark:from-gray-900 dark:via-gray-900 dark:to-blue-900 pl-0 xl:pl-10"
    >
      <div className="container px-6 pt-8 py-16 mx-auto">
        <div className="xl:items-center xl:-mx-8 xl:flex">
          {/* Heading Section */}
          <div className="flex flex-col items-center xl:w-1/5 xl:items-start xl:mx-8">
            <h1 className="text-3xl font-semibold text-gray-800 capitalize dark:text-white text-center lg:text-4xl">
              {content.pricing.heading}
            </h1>
            <div className="mt-6 text-gray-500 dark:text-gray-300 text-center md:text-start">
              {content.pricing.subheadings.map((subheading) => (
                <p key={subheading} className="mt-2">
                  {subheading}
                </p>
              ))}
            </div>
          </div>

          {/* Pricing Cards */}
          <div className="flex-1 xl:mx-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {content.pricing.plans.map((plan) => {
                const titleClass = `text-lg lg:text-xl font-bold text-transparent bg-clip-text ${
                  plan.titleGradientColors.length === 1
                    ? plan.titleGradientColors[0]
                    : `bg-gradient-to-r ${plan.titleGradientColors.join(' ')}`
                }`;

                return (
                  <div
                    key={plan.title}
                    className="transition ease-in-out duration-300 transform hover:scale-105 hover:shadow-lg bg-white dark:bg-gray-900 dark:shadow-black/50 mx-auto border rounded-lg p-4"
                  >
                    <div className="flex flex-col h-full">
                      <h2 className={titleClass}>{plan.title}</h2>
                      <p className="mt-1 text-orange-700 dark:text-blue-300 opacity-75">
                        {plan.subtext}
                      </p>
                      <div className="mt-4 text-gray-500 dark:text-gray-300">
                        <ul className="list-disc pl-4 space-y-1">
                          <li>24/7 Customer Support</li>
                          <li>Access to Premium Features</li>
                          <li>Cloud Backup and Data Security</li>
                          <li>Regular Updates</li>
                        </ul>
                        <p className="mt-3">
                          <strong>Best for businesses</strong> looking for reliable service with premium features.
                        </p>
                      </div>

                      {/* Pricing Display */}
                      {plan.type === "per token" ? (
                        <h3 className="mt-4 text-xl font-bold text-gray-700 sm:text-2xl dark:text-gray-300">
                          ${plan.price} <span className="text-sm font-medium">per token</span>
                        </h3>
                      ) : plan.type === "time" ? (
                        <h3 className="mt-4 text-xl font-bold text-gray-700 sm:text-2xl dark:text-gray-300">
                          ${plan.yearly} <span className="text-sm font-medium">per year</span>
                          <div className="text-sm font-medium opacity-50">
                            or ${plan.monthly} per month
                          </div>
                        </h3>
                      ) : null}

                      {/* CTA */}
                      <div className="mt-auto">
                        <button className="mt-3 w-full py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition duration-200">
                          Choose Plan
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
