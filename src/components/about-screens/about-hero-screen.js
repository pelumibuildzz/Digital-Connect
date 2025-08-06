import { Roboto } from "next/font/google";

const roboto = Roboto({
  subsets: ["latin"],
  variable: "--font-roboto",
  weight: ["300", "400", "500", "700"],
});

const AboutHeroScreen = () => {
  return (
    <section
      className={`min-h-screen bg-primary text-secondary flex items-center justify-center px-8 pt-32 pb-20 ${roboto.variable} font-roboto`}
    >
      <div className="max-w-7xl mx-auto">
        {/* Hero Content */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
            Connecting Nigeria to the
            <span className="text-accent block">Digital Future</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-300 leading-relaxed max-w-3xl mx-auto">
            For over a decade, Digital Connect has been at the forefront of
            Nigeria's digital transformation, delivering reliable, high-speed
            internet solutions that empower communities, businesses, and dreams
            across the nation.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-20">
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-accent mb-2">
              500K+
            </div>
            <div className="text-sm md:text-base text-gray-400">
              Happy Customers
            </div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-accent mb-2">
              36
            </div>
            <div className="text-sm md:text-base text-gray-400">
              States Covered
            </div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-accent mb-2">
              99.9%
            </div>
            <div className="text-sm md:text-base text-gray-400">
              Network Uptime
            </div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-accent mb-2">
              24/7
            </div>
            <div className="text-sm md:text-base text-gray-400">
              Expert Support
            </div>
          </div>
        </div>

        {/* Mission & Vision Cards */}
        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-white/5 backdrop-blur-sm rounded-xl p-8 border border-white/10">
            <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mb-6">
              <svg
                className="w-8 h-8 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13 10V3L4 14h7v7l9-11h-7z"
                />
              </svg>
            </div>
            <h3 className="text-2xl font-bold mb-4 text-accent">Our Mission</h3>
            <p className="text-gray-300 leading-relaxed">
              To democratize internet access across Nigeria by providing
              reliable, affordable, and lightning-fast connectivity that bridges
              the digital divide and empowers every Nigerian to participate in
              the global economy.
            </p>
          </div>

          <div className="bg-white/5 backdrop-blur-sm rounded-xl p-8 border border-white/10">
            <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mb-6">
              <svg
                className="w-8 h-8 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                />
              </svg>
            </div>
            <h3 className="text-2xl font-bold mb-4 text-accent">Our Vision</h3>
            <p className="text-gray-300 leading-relaxed">
              To be Africa's leading internet service provider, recognized for
              innovation, exceptional customer service, and our commitment to
              building a digitally connected continent where everyone thrives.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutHeroScreen;
