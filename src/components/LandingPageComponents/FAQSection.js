import { Accordion } from "flowbite-react";

export default function FAQSection({ content }) {
  return (
    <section id="faq" className="bg-white dark:bg-gray-900 pt-16 pb-20">
      <div className="container max-w-5xl px-6 mx-auto">
        <h1 className="text-3xl font-extrabold text-center text-gray-800 lg:text-4xl dark:text-white">
          Frequently Asked Questions
        </h1>
        <p className="mt-4 text-center text-gray-500 dark:text-gray-400 text-base max-w-2xl mx-auto">
          Got a question? We've got answers. Check out some of the most common inquiries below.
        </p>

        <div className="mt-12">
          <Accordion alwaysOpen className="bg-white dark:bg-gray-900 divide-y divide-gray-200 dark:divide-gray-700 rounded-lg shadow-sm">
            {content.faq.map((faq, index) => (
              <Accordion.Panel key={index}>
                <Accordion.Title className="text-lg font-medium text-left text-gray-800 dark:text-gray-200 hover:text-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 transition duration-150 ease-in-out">
                  {faq.question}
                </Accordion.Title>
                <Accordion.Content>
                  <p className="mt-2 text-gray-600 dark:text-gray-400 leading-relaxed">
                    {faq.answer}
                  </p>
                </Accordion.Content>
              </Accordion.Panel>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
