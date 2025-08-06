import React from "react";
import { HelpCircle } from "lucide-react";
import Link from "next/link";
const NeedSupportScreen = () => {
  return (
    <div className="w-screen px-4 sm:px-6 lg:px-8 py-12 bg-secondary">
      <div className="max-w-3xl mx-auto bg-secondary/90 rounded-xl shadow-lg p-8">
        <div className="bg-gradient-to-r from-primary to-gray-800 rounded-xl p-8 text-center">
          <div className="mb-4">
            <HelpCircle className="w-12 h-12 text-secondary mx-auto" />
          </div>
          <h3 className="text-2xl font-bold text-secondary mb-3">
            Still experiencing issues?
          </h3>
          <p className="text-gray-300 mb-6 max-w-md mx-auto">
            Our technical support team is available 24/7 to provide personalized
            assistance and advanced troubleshooting.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="bg-accent text-secondary px-8 py-3 rounded-lg font-semibold hover:bg-accent/60 transition-colors duration-200 inline-block"
            >
              Contact Technical Support
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NeedSupportScreen;
