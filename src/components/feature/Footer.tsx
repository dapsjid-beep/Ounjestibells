
import React from "react";
import { Link } from "react-router-dom";

/**
 * Footer component for the AfroFeast website.
 *
 * The component includes:
 *  - Company branding and social links
 *  - Navigation quick links using &lt;Link&gt; from react‑router-dom
 *  - Service list
 *  - Contact information
 *  - Bottom bar with copyright, policies, and builder credit
 *
 * The component also safely calculates the current year once at render time.
 */
export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <i className="ri-fire-fill text-orange-500 text-2xl"></i>
              <span className="text-2xl font-bold" style={{ fontFamily: '"Pacifico", serif' }}>
                Ọ̀unjẹ́ TBells
              </span>
            </div>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-orange-500 transition-colors">
                <i className="ri-facebook-fill text-xl"></i>
              </a>
              <a href="#" className="text-gray-400 hover:text-orange-500 transition-colors">
                <i className="ri-instagram-fill text-xl"></i>
              </a>
              <a href="#" className="text-gray-400 hover:text-orange-500 transition-colors">
                <i className="ri-twitter-fill text-xl"></i>
              </a>
              <a href="#" className="text-gray-400 hover:text-orange-500 transition-colors">
                <i className="ri-youtube-fill text-xl"></i>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-base sm:text-lg font-semibold text-white">
              Quick Links
            </h4>
            <ul className="space-y-2">
              <li>
                <Link
                  to="/"
                  className="text-sm sm:text-base text-gray-300 hover:text-orange-400 transition-colors"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/menu"
                  className="text-sm sm:text-base text-gray-300 hover:text-orange-400 transition-colors"
                >
                  Menu
                </Link>
              </li>
              <li>
                <Link
                  to="/about"
                  className="text-sm sm:text-base text-gray-300 hover:text-orange-400 transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <a
                  href="#chef-services"
                  className="text-sm sm:text-base text-gray-300 hover:text-orange-400 transition-colors"
                >
                  Chef Services
                </a>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h4 className="text-base sm:text-lg font-semibold text-white">
              Our Services
            </h4>
            <ul className="space-y-2">
              <li>
                <span className="text-sm sm:text-base text-gray-300">
                  Food Delivery
                </span>
              </li>
              <li>
                <span className="text-sm sm:text-base text-gray-300">
                  Personal Chef
                </span>
              </li>
              <li>
                <span className="text-sm sm:text-base text-gray-300">
                  Event Catering
                </span>
              </li>
              <li>
                <span className="text-sm sm:text-base text-gray-300">
                  Cooking Classes
                </span>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="text-base sm:text-lg font-semibold text-white">
              Contact Us
            </h4>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <i className="ri-map-pin-line text-orange-400 mt-1 flex-shrink-0" />
                <span className="text-sm sm:text-base text-gray-300">
                  621 Noble Grove Ln, Fort Worth, Texas 76140
                </span>
              </div>
              <div className="flex items-center space-x-3">
                <i className="ri-phone-line text-orange-400 flex-shrink-0" />
                <span className="text-sm sm:text-base text-gray-300">
                  +1 (817) 808-2448
                </span>
              </div>
              <div className="flex items-center space-x-3">
                <i className="ri-mail-line text-orange-400 flex-shrink-0" />
                <span className="text-sm sm:text-base text-gray-300">
                  cheftiti@ounjetibells.com
                </span>
              </div>
              <div className="flex items-center space-x-3">
                <i className="ri-time-line text-orange-400 flex-shrink-0" />
                <span className="text-sm sm:text-base text-gray-300">
                  24/7 Service
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm mb-4 md:mb-0">
            © 2024 Ọ̀unjẹ́ TBells. All rights reserved.
          </p>
          <div className="flex items-center space-x-4">
            <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">
              Terms of Service
            </a>
            <a href="https://readdy.ai/?origin=logo" className="text-gray-400 hover:text-white text-sm transition-colors">
              Website Builder
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
