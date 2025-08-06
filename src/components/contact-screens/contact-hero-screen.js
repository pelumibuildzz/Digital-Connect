import { Roboto } from "next/font/google";
import contactData from "@/data/contact.json";

const roboto = Roboto({
  subsets: ["latin"],
  variable: "--font-roboto",
  weight: ["300", "400", "500", "700"],
});

const ContactHeroScreen = () => {
  return (
    <section
      className={`min-h-screen overflow-x-hidden bg-primary text-secondary px-8 pt-32 pb-16 ${roboto.variable} font-roboto`}
    >
      <div className="max-w-7xl mx-auto">
        {/* Hero Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
            Get in
            <span className="text-accent"> Touch</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-300 leading-relaxed max-w-3xl mx-auto">
            We're here to help you stay connected. Reach out to our team for
            support, sales inquiries, or any questions about our services.
          </p>
        </div>

        {/* Contact Grid */}
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Contact Information */}
          <div className="space-y-12">
            {/* Phone Numbers */}
            <div>
              <h2 className="text-2xl font-bold text-accent mb-6">
                Phone Numbers
              </h2>
              <div className="space-y-4">
                {contactData.phoneNumbers.map((phone, index) => (
                  <div
                    key={index}
                    className="bg-gray-900 rounded-lg p-6 hover:bg-gray-800 transition-colors"
                  >
                    <h3 className="text-lg font-semibold text-secondary mb-2">
                      {phone.type}
                    </h3>
                    <a
                      href={`tel:${phone.number.replace(/\s+/g, "")}`}
                      className="text-accent text-xl font-medium hover:text-orange-400 transition-colors"
                    >
                      {phone.number}
                    </a>
                    <p className="text-gray-400 text-sm mt-1">
                      Available: {phone.available}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Email Addresses */}
            <div>
              <h2 className="text-2xl font-bold text-accent mb-6">
                Email Addresses
              </h2>
              <div className="space-y-4">
                {contactData.emails.map((email, index) => (
                  <div
                    key={index}
                    className="bg-gray-900 rounded-lg p-6 hover:bg-gray-800 transition-colors"
                  >
                    <h3 className="text-lg font-semibold text-secondary mb-2">
                      {email.type}
                    </h3>
                    <a
                      href={`mailto:${email.address}`}
                      className="text-accent text-lg font-medium hover:text-orange-400 transition-colors block"
                    >
                      {email.address}
                    </a>
                    <p className="text-gray-400 text-sm mt-2">
                      {email.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Addresses and Contact Form */}
          <div className="space-y-12">
            {/* Office Locations */}
            <div>
              <h2 className="text-2xl font-bold text-accent mb-6">
                Office Locations
              </h2>
              <div className="space-y-6">
                {contactData.addresses.map((address, index) => {
                  const fullAddress = `${address.street}, ${address.city}, ${address.state}, ${address.country}`;
                  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                    fullAddress
                  )}`;

                  return (
                    <div
                      key={index}
                      className="bg-gray-900 rounded-lg p-6 hover:bg-gray-800 transition-colors"
                    >
                      <h3 className="text-lg font-semibold text-secondary mb-3">
                        {address.type}
                      </h3>
                      <a
                        href={mapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-gray-300 hover:text-accent transition-colors block space-y-1 group"
                      >
                        <p className="group-hover:underline">
                          {address.street}
                        </p>
                        <p className="group-hover:underline">
                          {address.city}, {address.state}
                        </p>
                        <p className="group-hover:underline">
                          {address.country} {address.postalCode}
                        </p>
                        <div className="text-accent text-sm mt-2 opacity-0 group-hover:opacity-100 transition-opacity">
                          📍 View on Google Maps
                        </div>
                      </a>
                      <p className="text-gray-400 text-sm mt-3">
                        Hours: {address.hours}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Social Media */}
            <div>
              <h2 className="text-2xl font-bold text-accent mb-6">Follow Us</h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {contactData.socialMedia.map((social, index) => (
                  <a
                    key={index}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-gray-900 rounded-lg p-4 text-center hover:bg-gray-800 transition-colors group"
                  >
                    <h3 className="text-secondary font-semibold mb-1">
                      {social.platform}
                    </h3>
                    <p className="text-accent text-sm group-hover:text-orange-400 transition-colors">
                      {social.handle}
                    </p>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactHeroScreen;
