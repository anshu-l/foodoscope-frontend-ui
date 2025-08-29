import logo_2 from "../../assets/logo_2.png";
import { Link } from "react-router-dom";

export default function FooterSection() {
  return (
    <footer className="bg-[#1D1D1D] py-8 w-full font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-y-10 md:gap-y-0 md:gap-x-20 items-start">
          {/* Logo + Description */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left col-span-1 md:col-span-1">
            <div className="flex items-center mb-4">
              <img src={logo_2} className="h-12 w-auto mr-3" alt="Foodoscope Logo" />
              <span className="text-2xl font-bold flex items-center" style={{fontFamily: 'Inter, sans-serif'}}>
                <span style={{ color: "#04c389" }}>Foodo</span>
                <span className="ml-0.5" style={{ color: "#fff" }}>scope</span>
                <span style={{ color: "#04c389" }}>.</span>
              </span>
            </div>
            <p className="text-sm text-white tracking-tight leading-snug max-w-[270px] md:max-w-[320px]">
              We are a deep-tech company making food computable through science and structured data. Our APIs power innovation across food, recipes, flavor, nutrition, health, and sustainability.
            </p>
          </div>

          {/* Legal */}
          <div className="flex flex-col items-center md:items-start">
            <h3 className="font-bold text-base mb-2 text-white">Legal</h3>
            <ul className="space-y-1 text-base">
              <li>
                <Link to="/termsandcondition" className="text-white hover:text-[#04c389] transition-colors font-normal">Terms & Conditions</Link>
              </li>
              <li>
                <Link to="/privacy" className="text-white hover:text-[#04c389] transition-colors font-normal">Privacy Policy</Link>
              </li>
              <li>
                <Link to="/shipping-policy" className="text-white hover:text-[#04c389] transition-colors font-normal">Shipping Policy</Link>
              </li>
              <li>
                <Link to="/cancellation-refund" className="text-white hover:text-[#04c389] transition-colors font-normal">Cancellation & Refunds</Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div className="flex flex-col items-center md:items-start">
            <h3 className="font-bold text-base mb-2 text-white">Company</h3>
            <ul className="space-y-1 text-base">
              <li>
                <a href="https://cosylab.iiitd.edu.in/" target="_blank" rel="noopener noreferrer" className="text-white hover:text-[#04c389] transition-colors font-normal">CoSyLab</a>
              </li>
              <li>
                <Link to="/about" className="text-white hover:text-[#04c389] transition-colors font-normal">About Us</Link>
              </li>
              <li>
                <Link to="/contact-us" className="text-white hover:text-[#04c389] transition-colors font-normal">Contact Us</Link>
              </li>
            </ul>
          </div>

          {/* Socials */}
          <div className="flex flex-col items-center md:items-start">
            <h3 className="font-bold text-base mb-2 text-white">Socials</h3>
            <div className="flex flex-col gap-4 mt-1">
              <a href="https://linkedin.com/company/foodoscope" target="_blank" rel="noopener noreferrer" className="hover:text-[#04c389] transition-colors flex items-center">
                <svg width="28" height="28" fill="none" viewBox="0 0 24 24" className="mr-0 md:mr-2" xmlns="http://www.w3.org/2000/svg"><path d="M19 0H5C2.24 0 0 2.24 0 5v14c0 2.76 2.24 5 5 5h14c2.76 0 5-2.24 5-5V5c0-2.76-2.24-5-5-5zm-9 19H5v-8h5v8zm-2.5-9.25c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm15.5 9.25c0 1.1-.9 2-2 2h-3v-4c0-1.1-.9-2-2-2s-2 .9-2 2v4h-3c-1.1 0-2-.9-2-2v-8h5v1.5c.6-.9 1.7-1.5 2.8-1.5 2.2 0 4 1.8 4 4v4z" fill="currentColor"/></svg>
              </a>
              <a href="https://www.instagram.com/foodoscope_api/" target="_blank" rel="noopener noreferrer" className="hover:text-[#04c389] transition-colors flex items-center">
                <svg width="28" height="28" fill="none" viewBox="0 0 24 24" className="mr-0 md:mr-2" xmlns="http://www.w3.org/2000/svg"><path d="M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2zm0 1.5A4.25 4.25 0 0 0 3.5 7.75v8.5A4.25 4.25 0 0 0 7.75 20.5h8.5A4.25 4.25 0 0 0 20.5 16.25v-8.5A4.25 4.25 0 0 0 16.25 3.5h-8.5zm4.25 3.25a5.25 5.25 0 1 1 0 10.5 5.25 5.25 0 0 1 0-10.5zm0 1.5a3.75 3.75 0 1 0 0 7.5 3.75 3.75 0 0 0 0-7.5zm5.5.75a1 1 0 1 1-2 0 1 1 0 0 1 2 0z" fill="currentColor"/></svg>
              </a>
              <a href="https://x.com/foodoscopetech" target="_blank" rel="noopener noreferrer" className="hover:text-[#04c389] transition-colors flex items-center">
                <svg width="28" height="28" fill="none" viewBox="0 0 24 24" className="mr-0 md:mr-2" xmlns="http://www.w3.org/2000/svg"><path d="M17.53 3H21.5l-7.19 8.21L22.5 21h-6.56l-5.18-6.13L4.47 21H0.5l7.62-8.7L1.5 3h6.69l4.7 5.56L17.53 3zm-1.13 15.5h1.85l-5.06-5.99-1.48 1.7 4.69 4.29zm-9.1-13l5.06 5.99 1.48-1.7-4.69-4.29H7.3z" fill="currentColor"/></svg>
              </a>
            </div>
          </div>
        </div>
        {/* Footer Bottom */}
        <div className="mt-10 text-center text-xs text-gray-400">
          © 2025 Foodoscope Technologies Pvt. Ltd.
        </div>
      </div>
    </footer>
  );
}
