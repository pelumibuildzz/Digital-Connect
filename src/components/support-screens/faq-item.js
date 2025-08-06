import { Plus, X } from "lucide-react";

const FaqItem = ({ faq, isOpen, onToggle }) => {
  return (
    <div className="border-b border-gray-100 last:border-b-0">
      <button
        className="w-full px-6 py-5 text-left flex justify-between items-center hover:bg-gray-50 transition-colors duration-200"
        onClick={onToggle}
      >
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-1">
            <span className="inline-block px-2 py-1 bg-accent/10 text-accent text-xs font-medium rounded-full">
              {faq.category}
            </span>
          </div>
          <h3 className="text-lg font-semibold text-gray-900 pr-4">
            {faq.question}
          </h3>
        </div>
        <div className="flex-shrink-0 ml-4">
          <div
            className={`w-6 h-6 rounded-full border-2 border-accent flex items-center justify-center transition-all duration-300 ${
              isOpen ? "bg-accent" : "bg-white"
            }`}
          >
            {isOpen ? (
              <X className="w-3 h-3 text-white" />
            ) : (
              <Plus className="w-3 h-3 text-accent" />
            )}
          </div>
        </div>
      </button>

      <div
        className={`transition-all duration-300 ease-in-out overflow-hidden ${
          isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="px-6 pb-5">
          <p className="text-gray-600 leading-relaxed text-base">
            {faq.answer}
          </p>
        </div>
      </div>
    </div>
  );
};

export default FaqItem;
