import {
  FaInstagram,
  FaFacebook,
  FaTwitter,
} from "react-icons/fa";

const Footer = () => {

  return (
    <footer className="bg-black text-white py-10">

      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-10">

        <div>
          <h2 className="text-3xl font-bold text-gold">
            Sharmili Bangle Shoppie
          </h2>

          <p className="mt-4 text-gray-400">
            Premium luxury bangles crafted for timeless beauty.
          </p>
        </div>

        <div>
          <h3 className="text-xl font-semibold mb-4">
            Quick Links
          </h3>

          <ul className="space-y-2 text-gray-400">
            <li>Home</li>
            <li>Shop</li>
            <li>About</li>
            <li>Contact</li>
          </ul>
        </div>

        <div>
          <h3 className="text-xl font-semibold mb-4">
            Follow Us
          </h3>

          <div className="flex gap-4 text-2xl">

            <FaInstagram className="hover:text-gold cursor-pointer" />

            <FaFacebook className="hover:text-gold cursor-pointer" />

            <FaTwitter className="hover:text-gold cursor-pointer" />

          </div>
        </div>

      </div>

      <div className="text-center mt-10 text-gray-500">
        © 2026 Sharmili Bangle Shoppie Kolpewadi. All rights reserved.
      </div>

    </footer>
  );
};

export default Footer;