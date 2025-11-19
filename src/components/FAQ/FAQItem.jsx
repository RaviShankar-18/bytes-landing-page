import { useState } from "react";
import { ChevronDown } from "lucide-react";

function FAQItem({ question, answer }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="bg-gray-800 bg-opacity-50 rounded-lg border border-gray-700 border-opacity-30">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-6 py-4 flex justify-between items-center text-left hover:bg-gray-700 hover:bg-opacity-30 transition"
      >
        <span className="text-white text-lg">{question}</span>
        <ChevronDown
          className={`w-5 h-5 text-gray-400 transition-transform ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>
      {isOpen && (
        <div className="px-6 pb-4 text-gray-400">
          <p>{answer}</p>
        </div>
      )}
    </div>
  );
}

export default FAQItem;
