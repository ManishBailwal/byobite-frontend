
"use client";

import { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";

const faqs = [
  {
    question: "What is BYOBite?",
    answer:
      "BYOBite helps people come together over food and shared experiences. You can join a gathering hosted by someone else or host your own bite and invite people to connect.",
  },
  {
    question: "How does Join a Bite work?",
    answer:
      "Browse upcoming bites, choose a gathering that interests you, and submit your details to express your interest. Check the gathering details for the location, timing, and any specific instructions.",
  },
  {
    question: "Do I need to bring my own food?",
    answer:
      "Food arrangements depend on the individual bite. Some gatherings may invite everyone to bring something to share, while others may have a different arrangement. Always check the details before joining.",
  },
  {
    question: "How can I host a Bite?",
    answer:
      "Create a bite by sharing the gathering details, choosing a suitable place, and explaining what guests should know beforehand. Make your invitation clear so people can decide whether it is right for them.",
  },
  {
    question: "Do I need to know other people before joining?",
    answer:
      "Not at all. BYOBite is designed to help people meet beyond their usual circles. You can join a gathering because you are interested in the experience and open to meeting new people.",
  },
  {
    question: "Are bites free to join?",
    answer:
      "It depends on the gathering. Any expected costs, contributions, or venue expenses should be clearly communicated in the bite details before you decide to join.",
  },
  {
    question: "Can I attend a bite alone?",
    answer:
      "Yes. You can express interest in a gathering on your own. Read the host's details and instructions, and contact the host if you need clarification before attending.",
  },
  {
    question: "What if I can no longer attend?",
    answer:
      "If your plans change, let the host know as early as possible using the contact or communication method provided for that bite.",
  },

{
  question: "Is there a minimum age to join BYOBite?",
  answer:
    "Yes. BYOBite is exclusively for adults aged 21 and above. You must be at least 21 years old to join a Bite, host a gathering, or participate in the BYOBite community. This helps us create a comfortable, adult-focused environment for meeting new people and sharing food.",
},

];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="relative overflow-hidden bg-white px-5 py-20 sm:px-8 sm:py-24 lg:px-12"
    >
      <div className="mx-auto max-w-4xl">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-orange-100 bg-orange-50 px-4 py-2 text-sm font-medium text-orange-700">
            <HelpCircle size={16} />
            Got questions?
          </div>

          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl lg:text-5xl">
            Frequently asked{" "}
            <span className="text-orange-600">questions</span>
          </h2>

          <p className="mt-4 text-base leading-7 text-gray-600 sm:text-lg">
            Everything you need to know about joining a bite, hosting a
            gathering, and meeting people over food.
          </p>
        </div>

        <div className="divide-y divide-gray-200 border-y border-gray-200">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;

            return (
              <div key={faq.question} className="py-1">
                <button
                  type="button"
                  onClick={() =>
                    setOpenIndex(isOpen ? null : index)
                  }
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${index}`}
                  className="flex w-full items-center justify-between gap-5 py-5 text-left sm:py-6"
                >
                  <span className="text-base font-semibold leading-7 text-gray-900 transition-colors hover:text-orange-600 sm:text-lg">
                    {faq.question}
                  </span>

                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-all duration-200 ${
                      isOpen
                        ? "rotate-180 bg-orange-100 text-orange-700"
                        : "bg-gray-100 text-gray-600"
                    }`}
                  >
                    <ChevronDown size={19} />
                  </span>
                </button>

                <div
                  id={`faq-answer-${index}`}
                  hidden={!isOpen}
                  className="pb-6 pr-10"
                >
                  <p className="text-sm leading-7 text-gray-600 sm:text-base">
                    {faq.answer}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        <p className="mt-8 text-center text-sm leading-6 text-gray-500">
          Every bite is different, so check the gathering details for
          specific arrangements and expectations.
        </p>
      </div>
    </section>
  );
}
