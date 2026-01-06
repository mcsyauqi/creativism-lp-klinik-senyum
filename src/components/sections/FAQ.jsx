import { useState } from "react";
import { faqs } from "../../data/content";
import Container from "../ui/Container";
import SectionHeader from "../ui/SectionHeader";
import Icon from "../ui/Icons";

export const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(0);

  const toggleAccordion = (index) => {
    setOpenIndex(openIndex === index ? -1 : index);
  };

  return (
    <section id="faq" className="py-20 bg-white">
      <Container>
        <SectionHeader
          title="Pertanyaan yang Sering Diajukan"
        />

        <div className="max-w-3xl mx-auto">
          {faqs.map((faq, index) => (
            <div key={index} className="accordion-item">
              <button
                className="accordion-header"
                onClick={() => toggleAccordion(index)}
                aria-expanded={openIndex === index}
              >
                <span>{faq.question}</span>
                <Icon
                  name={openIndex === index ? "chevronUp" : "chevronDown"}
                  className="w-5 h-5 text-primary flex-shrink-0 transition-transform"
                />
              </button>
              <div
                className={`accordion-content ${openIndex === index ? "open" : ""}`}
              >
                <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default FAQ;
