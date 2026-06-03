import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaTwitter,
} from "react-icons/fa";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="bg-gradient-to-b from-[#1c0038] to-[#120028] text-gray-300">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Left Section */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <Image
                src="/icons/logo.png"
                alt="InsightFlow AI Logo"
                width={44}
                height={44}
                className="object-contain"
                priority
              />
              <span className="text-white text-xl font-semibold">InsightFlow AI</span>
            </div>

            <h3 className="text-3xl font-semibold text-white mb-2">
              Do you need help anything?
            </h3>

            <p className="text-gray-400 mb-6">
              Join to receive new updates.
            </p>

            {/* Email Form */}
            <div className="flex flex-col sm:flex-row gap-3 max-w-md">
              <input
                type="email"
                placeholder="Enter Email"
                className="flex-1 h-12 px-4 rounded-md bg-white/10 border border-white/10 outline-none text-white placeholder:text-gray-500"
              />

              <button className="h-12 px-6 rounded-md bg-violet-600 hover:bg-violet-500 transition text-white font-medium">
                Subscribe
              </button>
            </div>

            {/* Social Icons */}
            <div className="flex items-center gap-4 mt-8">
              {[
                FaFacebookF,
                FaInstagram,
                FaLinkedinIn,
                FaTwitter,
              ].map((Icon, index) => (
                <button
                  key={index}
                  className="w-11 h-11 rounded-full bg-white/10 hover:bg-violet-600 transition flex items-center justify-center"
                >
                  <Icon size={18} />
                </button>
              ))}
            </div>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-white font-semibold text-lg mb-5">
              Company
            </h4>

            <ul className="space-y-3">
              <li>
                <Link href="#" className="hover:text-white transition">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-white transition">
                  Career
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-white transition">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-white transition">
                  Pricing
                </Link>
              </li>
            </ul>
          </div>

          {/* Product */}
          <div>
            <h4 className="text-white font-semibold text-lg mb-5">
              Product
            </h4>

            <ul className="space-y-3">
              <li>
                <Link href="#" className="hover:text-white transition">
                  Trading
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-white transition">
                  Popular
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-white transition">
                  Features
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-white transition">
                  Customers
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources + Contact */}
          <div className="space-y-10">
            <div>
              <h4 className="text-white font-semibold text-lg mb-5">
                Resources
              </h4>

              <ul className="space-y-3">
                <li>
                  <Link href="#" className="hover:text-white transition">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-white transition">
                    Contact
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-white transition">
                    Accounting
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-semibold text-lg mb-5">
                Contact Us
              </h4>

              <ul className="space-y-4">
                <li className="flex items-center gap-3">
                  <Mail size={16} />
                  <span>InsightFlowAI@gmail.com</span>
                </li>

                <li className="flex items-center gap-3">
                  <Phone size={16} />
                  <span>+881300-460-2595</span>
                </li>

                <li className="flex items-center gap-3">
                  <MapPin size={16} />
                  <span>Narsingdi BD, Dhaka</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="border-t border-white/10 mt-14 pt-8 text-center text-sm text-gray-500">
          © 2026 InsightFlow AI - Design by InsightFlowAI
        </div>
      </div>
    </footer>
  );
}