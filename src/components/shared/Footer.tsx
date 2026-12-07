
import Link from "next/link";
import { FaFacebookF, FaInstagram, FaGithub } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className=" bg-gray-50">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-4 py-8 md:flex-row">
        <Link href="/" className="text-xl font-bold text-gray-900">
          E-Commerce
        </Link>

        <div className="flex gap-6 text-sm text-gray-600">
          <Link href="/" className="hover:text-blue-600">
            Home
          </Link>
          <Link href="/products" className="hover:text-blue-600">
            Products
          </Link>
        </div>

        <div className="flex gap-5 text-gray-600">
          <a href="#" aria-label="Facebook" className="hover:text-blue-600">
            <FaFacebookF />
          </a>
          <a href="#" aria-label="Instagram" className="hover:text-blue-600">
            <FaInstagram />
          </a>
          <a href="#" aria-label="GitHub" className="hover:text-blue-600">
            <FaGithub />
          </a>
        </div>
      </div>

      <div className="border-t py-4 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} E-Commerce. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
