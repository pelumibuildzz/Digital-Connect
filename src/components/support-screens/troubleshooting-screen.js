"use client";
import { useState, useMemo } from "react";
import { Roboto } from "next/font/google";
import { Search, Info } from "lucide-react";
import TroubleshootingItem from "./troubleshooting-item";
import troubleshootingData from "../../data/troubleshooting.json";

const roboto = Roboto({
  subsets: ["latin"],
  variable: "--font-roboto",
  weight: ["300", "400", "500", "700"],
});

const TroubleshootingScreen = () => {
  const [openItem, setOpenItem] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedDifficulty, setSelectedDifficulty] = useState("All");

  // Get unique categories and difficulties
  const categories = useMemo(() => {
    const cats = [
      ...new Set(
        troubleshootingData.troubleshooting.map((guide) => guide.category)
      ),
    ];
    return ["All", ...cats];
  }, []);

  const difficulties = useMemo(() => {
    const diff = [
      ...new Set(
        troubleshootingData.troubleshooting.map((guide) => guide.difficulty)
      ),
    ];
    return ["All", ...diff];
  }, []);

  // Filter troubleshooting guides based on category and difficulty
  const filteredGuides = useMemo(() => {
    let filtered = troubleshootingData.troubleshooting;

    if (selectedCategory !== "All") {
      filtered = filtered.filter(
        (guide) => guide.category === selectedCategory
      );
    }

    if (selectedDifficulty !== "All") {
      filtered = filtered.filter(
        (guide) => guide.difficulty === selectedDifficulty
      );
    }

    return filtered;
  }, [selectedCategory, selectedDifficulty]);

  const handleToggle = (id) => {
    setOpenItem(openItem === id ? null : id);
  };

  const getDifficultyColor = (difficulty) => {
    switch (difficulty.toLowerCase()) {
      case "easy":
        return "border-green-200 bg-green-50 text-green-700 hover:bg-green-100";
      case "medium":
        return "border-yellow-200 bg-yellow-50 text-yellow-700 hover:bg-yellow-100";
      case "hard":
        return "border-red-200 bg-red-50 text-red-700 hover:bg-red-100";
      default:
        return "border-gray-200 bg-gray-50 text-gray-700 hover:bg-gray-100";
    }
  };

  return (
    <section
      className={`min-h-screen bg-gray-50 py-16 px-4 ${roboto.variable} font-roboto`}
    >
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Troubleshooting
            <span className="text-accent block">Guide</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Step-by-step solutions to common internet and connectivity issues.
            Follow our guided troubleshooting to resolve problems quickly.
          </p>
        </div>

        {/* Filter Controls */}
        <div className="mb-8 space-y-4">
          {/* Category Filter */}
          <div>
            <h3 className="text-sm font-semibold text-gray-700 mb-3">
              Filter by Category:
            </h3>
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 border ${
                    selectedCategory === category
                      ? "bg-accent text-white border-accent shadow-lg"
                      : "bg-white text-gray-600 hover:bg-gray-100 border-gray-200"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          {/* Difficulty Filter */}
          <div>
            <h3 className="text-sm font-semibold text-gray-700 mb-3">
              Filter by Difficulty:
            </h3>
            <div className="flex flex-wrap gap-2">
              {difficulties.map((difficulty) => (
                <button
                  key={difficulty}
                  onClick={() => setSelectedDifficulty(difficulty)}
                  className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 border ${
                    selectedDifficulty === difficulty
                      ? "bg-accent text-white border-accent shadow-lg"
                      : selectedDifficulty === "All"
                      ? "bg-white text-gray-600 hover:bg-gray-100 border-gray-200"
                      : getDifficultyColor(difficulty)
                  }`}
                >
                  {difficulty}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Troubleshooting Items */}
        <div className="bg-white rounded-xl shadow-lg overflow-hidden mb-8">
          {filteredGuides.length > 0 ? (
            filteredGuides.map((guide) => (
              <TroubleshootingItem
                key={guide.id}
                guide={guide}
                isOpen={openItem === guide.id}
                onToggle={() => handleToggle(guide.id)}
              />
            ))
          ) : (
            <div className="px-6 py-12 text-center">
              <div className="w-16 h-16 mx-auto mb-4 bg-gray-100 rounded-full flex items-center justify-center">
                <Search className="w-8 h-8 text-gray-400" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                No guides found
              </h3>
              <p className="text-gray-600">
                Try adjusting your filters to find troubleshooting guides that
                match your needs.
              </p>
            </div>
          )}
        </div>

        {/* Quick Tips */}
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 mb-8">
          <div className="flex items-start gap-3">
            <div className="flex-shrink-0">
              <Info className="w-6 h-6 text-blue-600 mt-0.5" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-blue-900 mb-2">
                Quick Tips
              </h3>
              <ul className="text-blue-800 space-y-1 text-sm">
                <li>
                  • Most connection issues can be resolved by restarting your
                  router
                </li>
                <li>
                  • Check our status page for known outages before
                  troubleshooting
                </li>
                <li>
                  • Keep your router in an open, central location for best Wi-Fi
                  coverage
                </li>
                <li>
                  • Update your device drivers regularly for optimal performance
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TroubleshootingScreen;
