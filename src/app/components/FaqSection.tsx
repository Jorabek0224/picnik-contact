"use client";
import { useState } from "react";
import { ChevronDown } from "lucide-react";

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const faqs = [
    "Buyurtma qanday beriladi?",
    "To‘lov usullari qanday?",
    "Mahsulotlar qancha kunda yetib keladi?",
    "Kafolat muddati qancha?",
    "Mahsulotni qaytarish mumkinmi?",
  ];

  return (
    <section className="bg-gray-50 py-10 px-4">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-2xl sm:text-3xl font-bold text-center mb-8">
          Tez-tez beriladigan savollar
        </h2>

        {faqs.map((faq, index) => (
          <div
            key={index}
            className="bg-white border rounded-lg p-4 mb-3 cursor-pointer"
            onClick={() => toggleFAQ(index)}
          >
            <div className="flex justify-between items-center">
              <h3 className="font-medium">{faq}</h3>
              <ChevronDown
                className={`transition-transform ${
                  openIndex === index ? "rotate-180" : ""
                }`}
              />
            </div>
            {openIndex === index && (
              <p className="mt-2 text-gray-600 text-sm">
                Bu savol bo‘yicha batafsil javob shu yerda joylashadi.
              </p>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
