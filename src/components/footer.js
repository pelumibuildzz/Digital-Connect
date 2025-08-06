import React from "react";
import Link from "next/link";
import { Mail, Phone, MapPin, ExternalLink } from "lucide-react";
import contact from "../data/contact.json";
import { Roboto } from "next/font/google";

const roboto = Roboto({
  subsets: ["latin"],
  variable: "--font-roboto",
});

const Footer = () => {
  return (
    <footer
      className={`bg-primary text-secondary border-t border-secondary/10 mt-4 ${roboto.variable} font-roboto`}
    >
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="text-2xl font-bold text-accent">
              Digital Connect
            </div>
            <p className="text-secondary/80 text-sm leading-relaxed">
              Connecting businesses with innovative digital solutions that drive
              growth and success in the modern world.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-secondary">
              Quick Links
            </h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/about"
                  className="text-secondary/80 hover:text-accent transition-colors duration-200 text-sm"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/plans"
                  className="text-secondary/80 hover:text-accent transition-colors duration-200 text-sm"
                >
                  Plans & Pricing
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-secondary/80 hover:text-accent transition-colors duration-200 text-sm"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-secondary">Services</h3>
            <ul className="space-y-2">
              <li>
                <a
                  href="#"
                  className="text-secondary/80 hover:text-accent transition-colors duration-200 text-sm"
                >
                  Web Development
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-secondary/80 hover:text-accent transition-colors duration-200 text-sm"
                >
                  Digital Marketing
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-secondary/80 hover:text-accent transition-colors duration-200 text-sm"
                >
                  Mobile Apps
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-secondary/80 hover:text-accent transition-colors duration-200 text-sm"
                >
                  Consulting
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-secondary">
              Get in Touch
            </h3>
            <div className="space-y-3">
              {/* Email */}
              <div className="flex items-start space-x-3">
                <Mail className="h-5 w-5 text-accent mt-0.5 flex-shrink-0" />
                <div>
                  <a
                    href={`mailto:${contact.email}`}
                    className="text-secondary/80 hover:text-accent transition-colors duration-200 text-sm"
                  >
                    {contact.email}
                  </a>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start space-x-3">
                <Phone className="h-5 w-5 text-accent mt-0.5 flex-shrink-0" />
                <div>
                  <a
                    href={`tel:${contact.phoneNumber}`}
                    className="text-secondary/80 hover:text-accent transition-colors duration-200 text-sm"
                  >
                    {contact.phoneNumber}
                  </a>
                </div>
              </div>

              {/* Address with Google Maps Link */}
              <div className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-accent mt-0.5 flex-shrink-0" />
                <div className="flex-1">
                  <a
                    href={`https://maps.google.com/?q=${encodeURIComponent(
                      contact.address
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-secondary/80 hover:text-accent transition-colors duration-200 text-sm group inline-flex items-start"
                  >
                    <span className="leading-relaxed">{contact.address}</span>
                    <ExternalLink className="h-3 w-3 ml-1 mt-0.5 opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-secondary/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0">
            {/* Copyright */}
            <div className="text-secondary/60 text-sm">
              © {new Date().getFullYear()} Digital Connect. All rights reserved.
            </div>

            {/* Legal Links */}
            <div className="flex space-x-6">
              <a
                href="/privacy"
                className="text-secondary/60 hover:text-accent transition-colors duration-200 text-sm"
              >
                Privacy Policy
              </a>
              <a
                href="/terms"
                className="text-secondary/60 hover:text-accent transition-colors duration-200 text-sm"
              >
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
