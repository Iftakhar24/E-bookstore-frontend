import { FaFacebook, FaYoutube, FaTwitter, FaInstagram } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-white text-gray-800 px-4 sm:px-6 py-10">
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 text-sm">
        {/* Logo & Description */}
        <div>
          <h2 className="text-xl font-bold text-blue-950 mb-2">BookVibe</h2>
          <p className="text-gray-600">
            BookVibe Your one-stop destination for books of every genre. Discover, explore, and enjoy a world of stories, knowledge, and inspiration all in one place.
Want to know more? Visit our social media pages for updates and bookish vibes!
          </p>
          <div className="flex gap-4 mt-4 text-blue-950 text-lg">
             <a href="https://www.facebook.com/iftakhar.mahmud.78" target="_blank" rel="noopener noreferrer">
        <FaFacebook className="hover:text-blue-600 cursor-pointer transition-colors" />
      </a>
            <FaYoutube />
            <FaTwitter />
            <FaInstagram />
          </div>
        </div>

        {/* Book Categories */}
        <div>
          <h3 className="font-semibold text-gray-900 mb-3">Book Categories</h3>
          <ul className="space-y-2 text-gray-600">
            <li>Islamic & Spiritual Books</li>
            <li>Fiction & Stories</li>
            <li>Adventure</li>
            <li>Explore the Unknown</li>
            <li className="text-blue-950 font-medium cursor-pointer hover:underline">
              View more →
            </li>
          </ul>
        </div>

        {/* Quick Links */}
        <div>
           <h3 className="font-semibold text-gray-900 mb-3">Quick Links</h3>
          <ul className="space-y-2 text-gray-600">
            <li><a href="about.html">About us</a></li>
            <li><a href="https://www.facebook.com/iftakhar.mahmud.78">Contact us</a></li>
            <li><a href="/signUp">Sign Up</a></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="font-semibold text-gray-900 mb-3">Our Store</h3>
          <ul className="space-y-2 text-gray-600">
            <li>3rd Floor, DLF Emporio Mall</li>
            <li>Nelson Mandela Road</li>
            <li>+123 345123 556</li>
            <li>support@bookcove.com</li>
            <li>New Delhi – 110070, India</li>
          </ul>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="mt-10 border-t pt-6 text-center text-xs text-gray-500">
        <p>© 2025 BookVibe Book Store Website. All Rights Reserved.</p>
        <p className="mt-1">Made with Love by Avantika</p>
      </div>
    </footer>
  );
}
