import { Roboto } from "next/font/google";
import contactData from "@/data/contact.json";

const roboto = Roboto({
  subsets: ["latin"],
  variable: "--font-roboto",
  weight: ["300", "400", "500", "700"],
});

const ContactMapScreen = () => {
  return (
    <section
      className={`bg-secondary text-primary py-16 px-8 ${roboto.variable} font-roboto`}
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Find <span className="text-accent">Our Offices</span>
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Visit us at any of our convenient locations across Nigeria. Click on
            any address to get directions.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Office List */}
          <div className="space-y-6">
            {contactData.addresses.map((address, index) => {
              const fullAddress = `${address.street}, ${address.city}, ${address.state}, ${address.country}`;
              const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                fullAddress
              )}`;
              const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
                fullAddress
              )}`;

              return (
                <div
                  key={index}
                  className="bg-white border border-gray-200 rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow"
                >
                  <h3 className="text-xl font-bold text-primary mb-3">
                    {address.type}
                  </h3>

                  <div className="text-gray-700 mb-4">
                    <p className="font-medium">{address.street}</p>
                    <p>
                      {address.city}, {address.state}
                    </p>
                    <p>
                      {address.country} {address.postalCode}
                    </p>
                  </div>

                  <div className="text-gray-600 mb-4">
                    <p className="text-sm">
                      <span className="font-medium">Hours:</span>{" "}
                      {address.hours}
                    </p>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3">
                    <a
                      href={mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center px-4 py-2 bg-accent text-primary font-semibold rounded-lg hover:bg-orange-600 transition-colors text-sm"
                    >
                      <svg
                        className="w-4 h-4 mr-2"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z"
                          clipRule="evenodd"
                        />
                      </svg>
                      View on Map
                    </a>
                    <a
                      href={directionsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center px-4 py-2 bg-primary text-secondary border border-gray-300 font-semibold rounded-lg hover:bg-gray-800 transition-colors text-sm"
                    >
                      <svg
                        className="w-4 h-4 mr-2"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z"
                          clipRule="evenodd"
                        />
                      </svg>
                      Get Directions
                    </a>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Map Pin Design */}
          <div className="bg-gradient-to-br from-accent to-orange-600 rounded-xl shadow-lg overflow-hidden relative">
            <div className="h-full min-h-[500px] flex items-center justify-center relative">
              {/* Background pattern */}
              <div className="absolute inset-0 opacity-10">
                <svg
                  width="100%"
                  height="100%"
                  viewBox="0 0 100 100"
                  className="absolute inset-0"
                >
                  <defs>
                    <pattern
                      id="grid"
                      width="10"
                      height="10"
                      patternUnits="userSpaceOnUse"
                    >
                      <path
                        d="M 10 0 L 0 0 0 10"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="0.5"
                      />
                    </pattern>
                  </defs>
                  <rect width="100%" height="100%" fill="url(#grid)" />
                </svg>
              </div>

              {/* Massive Map Pin */}
              <div className="relative z-10 text-center">
                <div className="inline-block relative">
                  {/* Pin shadow */}
                  <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 w-32 h-8 bg-black bg-opacity-20 rounded-full blur-sm"></div>

                  {/* Main pin */}
                  <svg
                    className="w-48 h-48 md:w-64 md:h-64 text-white drop-shadow-2xl animate-bounce"
                    style={{ animationDuration: "3s" }}
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                  </svg>

                  {/* Ripple effect */}
                  <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                    <div className="w-24 h-24 border-4 border-white border-opacity-30 rounded-full animate-ping"></div>
                    <div
                      className="absolute inset-0 w-24 h-24 border-4 border-white border-opacity-20 rounded-full animate-ping"
                      style={{ animationDelay: "1s" }}
                    ></div>
                  </div>
                </div>

                {/* Text content */}
                <div className="mt-8 text-white">
                  <h3 className="text-2xl md:text-3xl font-bold mb-4">
                    We're Here for You
                  </h3>
                  <p className="text-lg md:text-xl mb-6 opacity-90">
                    Multiple locations across Nigeria
                  </p>

                  {/* Quick stats */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-md mx-auto">
                    <div className="text-center">
                      <div className="text-3xl font-bold">
                        {contactData.addresses.length}
                      </div>
                      <div className="text-sm opacity-80">Offices</div>
                    </div>
                    <div className="text-center">
                      <div className="text-3xl font-bold">24/7</div>
                      <div className="text-sm opacity-80">Support</div>
                    </div>
                    <div className="text-center">
                      <div className="text-3xl font-bold">99.9%</div>
                      <div className="text-sm opacity-80">Uptime</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating contact cards */}
              <div className="absolute top-4 left-4 bg-white bg-opacity-95 rounded-lg p-4 shadow-lg max-w-xs hidden md:block">
                <h4 className="font-bold text-primary mb-2">Quick Contact</h4>
                <div className="text-sm text-gray-600 space-y-1">
                  <p>
                    📞{" "}
                    <a
                      href={`tel:${contactData.phoneNumbers[0]?.number.replace(
                        /\s+/g,
                        ""
                      )}`}
                      className="text-accent hover:text-orange-600 transition-colors"
                    >
                      {contactData.phoneNumbers[0]?.number}
                    </a>
                  </p>
                  <p>
                    ✉️{" "}
                    <a
                      href={`mailto:${contactData.emails[0]?.address}`}
                      className="text-accent hover:text-orange-600 transition-colors"
                    >
                      {contactData.emails[0]?.address}
                    </a>
                  </p>
                </div>
              </div>

              {/* Floating office count */}
              <div className="absolute top-4 right-4 bg-white bg-opacity-95 rounded-lg p-4 shadow-lg text-center hidden md:block">
                <div className="text-2xl font-bold text-accent">
                  {contactData.addresses.length}
                </div>
                <div className="text-sm text-gray-600">Locations</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactMapScreen;
