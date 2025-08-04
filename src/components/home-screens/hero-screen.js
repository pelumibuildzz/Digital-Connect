import Link from "next/link";
import { Roboto } from "next/font/google";

const roboto = Roboto({
  subsets: ["latin"],
  variable: "--font-roboto",
  weight: ["300", "400", "500", "700"],
});

const HeroScreen = () => {
  return (
    <section
      className={`min-h-screen overflow-x-hidden bg-primary text-secondary flex items-center justify-center px-8 pt-32 ${roboto.variable} font-roboto`}
    >
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
        {/* Left Content */}
        <div className="space-y-8">
          <div className="space-y-6">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
              Lightning-Fast
              <span className="text-accent block">Internet</span>
              for Modern Nigeria
            </h1>
            <p className="text-lg md:text-xl text-gray-300 leading-relaxed max-w-2xl">
              Experience blazing-fast fiber internet with 99.9% uptime. Connect
              your home, business, and dreams with Nigeria's most reliable
              internet service provider.
            </p>
          </div>

          {/* Key Features */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 py-6">
            <div className="text-center md:text-left">
              <div className="text-2xl font-bold text-accent">1Gbps</div>
              <div className="text-sm text-gray-400">Max Speed</div>
            </div>
            <div className="text-center md:text-left">
              <div className="text-2xl font-bold text-accent">99.9%</div>
              <div className="text-sm text-gray-400">Uptime</div>
            </div>
            <div className="text-center md:text-left">
              <div className="text-2xl font-bold text-accent">24/7</div>
              <div className="text-sm text-gray-400">Support</div>
            </div>
          </div>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <Link
              href="/plans"
              className="bg-accent hover:bg-secondary hover:text-primary text-secondary px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 text-center shadow-lg hover:shadow-xl"
            >
              View Our Plans
            </Link>
            <Link
              href="/contact"
              className="border-2 border-accent text-accent hover:bg-accent hover:text-secondary px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 text-center"
            >
              Get Free Quote
            </Link>
          </div>

          {/* Trust Indicators */}
          <div className="flex items-center gap-6 pt-6 text-sm text-gray-400">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span>No Installation Fees</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span>Free Router</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span>30-Day Trial</span>
            </div>
          </div>
        </div>

        {/* Right Content - Visual Element */}
        <div className="relative">
          <div className="relative z-10">
            {/* Main Visual - Network/Connection Graphic */}
            <div className="bg-gradient-to-br from-accent/20 to-accent/10 rounded-3xl p-12 backdrop-blur-sm border border-accent/20">
              <div className="space-y-8">
                {/* Speed Indicator */}
                <div className="text-center">
                  <div className="text-6xl font-bold text-accent mb-2">
                    1000
                  </div>
                  <div className="text-xl text-gray-300">Mbps Available</div>
                </div>

                {/* Connection Visual */}
                <div className="relative">
                  <div className="grid grid-cols-3 gap-4">
                    {[...Array(9)].map((_, i) => (
                      <div
                        key={i}
                        className={`h-12 rounded-lg ${
                          i === 4 ? "bg-accent" : "bg-accent/30"
                        } flex items-center justify-center`}
                      >
                        <div
                          className={`w-3 h-3 rounded-full ${
                            i === 4 ? "bg-secondary" : "bg-accent/60"
                          }`}
                        ></div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Connection Status */}
                <div className="text-center">
                  <div className="flex items-center justify-center gap-2">
                    <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                    <span className="text-green-400 font-medium">
                      Connected
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Background Decoration */}
          <div className="absolute inset-0 -z-10">
            <div className="absolute top-10 left-10 w-32 h-32 bg-accent/10 rounded-full blur-xl"></div>
            <div className="absolute bottom-10 right-10 w-24 h-24 bg-accent/5 rounded-full blur-lg"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroScreen;
