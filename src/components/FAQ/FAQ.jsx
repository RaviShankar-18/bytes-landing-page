import FAQItem from "./FAQItem";

function FAQ() {
  const faqs = [
    {
      question: "1. How fast can I start learning on BYTES?",
      answer:
        "You can start learning immediately after signing up. Our platform gives you instant access to thousands of case studies.",
    },
    {
      question: "2. How is BYTES different from traditional courses?",
      answer:
        "BYTES focuses on real-world case studies and practical learning rather than traditional lecture-based courses.",
    },
    {
      question: "3. Can I actually apply what I learn, or is it just theory?",
      answer:
        "All our content is based on real-world applications. You'll learn practical skills that you can apply immediately.",
    },
    {
      question: "4. What if I get stuck while learning?",
      answer:
        "We provide comprehensive support through our community forums, documentation, and direct support channels.",
    },
  ];

  return (
    <section className="bg-black py-20 px-16">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Left Side - Title */}
          <div>
            <h2 className="text-white text-5xl font-bold leading-tight">
              Frequently asked questions
            </h2>
            <p className="text-gray-400 text-lg mt-4">
              Answers to some questions you might have.
            </p>
          </div>

          {/* Right Side - FAQ Items */}
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <FAQItem
                key={index}
                question={faq.question}
                answer={faq.answer}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default FAQ;
