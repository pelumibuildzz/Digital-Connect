import { Roboto } from "next/font/google";
import contactData from "@/data/contact.json";

const roboto = Roboto({
  subsets: ["latin"],
  variable: "--font-roboto",
  weight: ["300", "400", "500", "700"],
});

const QuickContactScreen = () => {
  // Get primary contact info
  const primaryPhone = contactData.phoneNumbers.find(
    (phone) => phone.type === "Customer Support"
  );
  const primaryEmail = contactData.emails.find(
    (email) => email.type === "General Support"
  );
  const primaryAddress = contactData.addresses.find(
    (address) => address.type === "Headquarters"
  );

  return (
    <section
      className={`bg-secondary text-primary py-16 px-8 ${roboto.variable} font-roboto`}
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Quick <span className="text-accent">Contact</span>
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Need immediate assistance? Here are our primary contact details for
            quick access.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Phone */}
          <div className="bg-primary text-secondary rounded-xl p-8 text-center hover:shadow-lg transition-shadow">
            <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mx-auto mb-4">
              <svg
                className="w-8 h-8 text-primary"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold mb-2">Call Us</h3>
            <a
              href={`tel:${primaryPhone?.number.replace(/\s+/g, "")}`}
              className="text-accent text-lg font-semibold hover:text-orange-400 transition-colors block mb-2"
            >
              {primaryPhone?.number}
            </a>
            <p className="text-gray-400 text-sm">{primaryPhone?.available}</p>
          </div>

          {/* Email */}
          <div className="bg-primary text-secondary rounded-xl p-8 text-center hover:shadow-lg transition-shadow">
            <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mx-auto mb-4">
              <svg
                className="w-8 h-8 text-primary"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold mb-2">Email Us</h3>
            <a
              href={`mailto:${primaryEmail?.address}`}
              className="text-accent text-lg font-semibold hover:text-orange-400 transition-colors block mb-2 break-all"
            >
              {primaryEmail?.address}
            </a>
            <p className="text-gray-400 text-sm">We respond within 24 hours</p>
          </div>

          {/* Visit Us */}
          <div className="bg-primary text-secondary rounded-xl p-8 text-center hover:shadow-lg transition-shadow">
            <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mx-auto mb-4">
              <svg
                className="w-8 h-8 text-primary"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z"
                  clipRule="evenodd"
                />
              </svg>
            </div>
            <h3 className="text-xl font-bold mb-2">Visit Us</h3>
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                `${primaryAddress?.street}, ${primaryAddress?.city}, ${primaryAddress?.state}, ${primaryAddress?.country}`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-300 hover:text-accent transition-colors block mb-2 group"
            >
              <p className="font-semibold group-hover:underline">
                {primaryAddress?.street}
              </p>
              <p className="group-hover:underline">
                {primaryAddress?.city}, {primaryAddress?.state}
              </p>
              <div className="text-accent text-sm mt-1 opacity-0 group-hover:opacity-100 transition-opacity">
                📍 View on Google Maps
              </div>
            </a>
            <p className="text-gray-400 text-sm">{primaryAddress?.hours}</p>
          </div>
        </div>

        {/* Emergency Contact */}
        <div className="mt-12 bg-red-50 border border-red-200 rounded-xl p-6 text-center">
          <h3 className="text-red-800 font-bold text-lg mb-2">
            Emergency Technical Support
          </h3>
          <p className="text-red-600 mb-3">
            For urgent connection issues affecting business operations
          </p>
          <a
            href="tel:+2345551234569"
            className="bg-red-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-red-700 transition-colors inline-block"
          >
            +234 (555) 123-4569
          </a>
          <p className="text-red-500 text-sm mt-2">Available 24/7</p>
        </div>
      </div>
    </section>
  );
};

export default QuickContactScreen;
