import fullLightLogo from "../../assets/white-logo.png";
import fullDarkLogo from "../../assets/black-logo.png";
import logo_2 from "../../assets/logo_2.png";
import logo_2_withname from "../../assets/logo_2_withname.png";

export default function FooterSection({ content }) {
  return (
    <footer className="bg-gray-50 dark:bg-gray-800 py-8">
      <div className="container mx-auto px-6 sm:px-12 flex flex-col sm:flex-row items-center justify-between space-y-6 sm:space-y-0">
        <div className="flex items-center justify-center sm:justify-start space-x-4">
          {/* New Logo of Foodoscope in Footer */}
          <img src={logo_2} className="h-8 sm:h-10 mr-3" alt="Foodoscope Logo" />
          <span className="text-xl font-semibold text-gray-900 dark:text-white">
            <span className="text-green-500">Foodo</span>
            <span className="text-gray-600 dark:text-gray-300">scope</span>
          </span>
        </div>

        <p className="text-sm text-gray-600 dark:text-gray-300 text-center sm:text-left max-w-xs sm:max-w-md">
          {content.footer.message}
        </p>
      </div>

      {/* Footer Sections */}
      <div className="mt-8 border-t border-gray-200 dark:border-gray-700 pt-6">
        <div className="container mx-auto px-6 sm:px-12 flex flex-wrap justify-between text-gray-600 dark:text-gray-300">
          {/* About Us Section */}
          <div className="w-full sm:w-1/4 text-center sm:text-left mb-6 sm:mb-0">
            <h3 className="font-semibold text-lg text-gray-900 dark:text-white">About Us</h3>
            <p className="text-sm">
              We are a passionate team committed to bringing the best food discovery experience. Join us and explore amazing dishes and recipes.
            </p>
          </div>

          {/* Social Links Section */}
          <div className="w-full sm:w-1/4 text-center sm:text-left mb-6 sm:mb-0">
            <h3 className="font-semibold text-lg text-gray-900 dark:text-white">Follow Us</h3>
            <div className="flex justify-center sm:justify-start space-x-6">
              {/* Twitter Icon */}
              <a
                href="https://twitter.com/foodoscope"
                className="text-gray-600 dark:text-gray-300 hover:text-green-500 transition-colors"
                target="_blank"
                rel="noopener noreferrer"
              >
                <i className="fab fa-twitter fa-2x"></i>
              </a>
              {/* LinkedIn Icon */}
              <a
                href="https://linkedin.com/company/foodoscope"
                className="text-gray-600 dark:text-gray-300 hover:text-green-500 transition-colors"
                target="_blank"
                rel="noopener noreferrer"
              >
                <i className="fab fa-linkedin fa-2x"></i>
              </a>
              {/* Instagram Icon */}
              <a
                href="https://instagram.com/foodoscope"
                className="text-gray-600 dark:text-gray-300 hover:text-green-500 transition-colors"
                target="_blank"
                rel="noopener noreferrer"
              >
                <i className="fab fa-instagram fa-2x"></i>
              </a>
            </div>
          </div>

          {/* Contact Us Section */}
          <div className="w-full sm:w-1/4 text-center sm:text-left mb-6 sm:mb-0">
            <p className="text-sm">
              <a href="mailto:ganesh.bagler+foodoscope@gmail.com" className="text-blue-500 hover:underline">
                ganesh.bagler+foodoscope@gmail.com
              </a>
            </p>
            <h3 className="font-semibold text-lg text-gray-900 dark:text-white">Contact Us</h3>
            
          </div>


          {/* Quick Links Section */}
          <div className="w-full sm:w-1/4 text-center sm:text-left">
            <h3 className="font-semibold text-lg text-gray-900 dark:text-white">Quick Links</h3>
            <ul className="text-sm space-y-1">
              <li><a href="/about" className="hover:text-green-500 transition-colors">About Us</a></li>
              <li><a href="/terms" className="hover:text-green-500 transition-colors">Terms of Service</a></li>
              <li><a href="/privacy" className="hover:text-green-500 transition-colors">Privacy Policy</a></li>
              <li><a href="/contact" className="hover:text-green-500 transition-colors">Contact</a></li>
            </ul>
          </div>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="mt-8 text-center text-sm text-gray-600 dark:text-gray-300">
        {/* <p>© {new Date().getFullYear()} Foodoscope. All rights reserved.</p> */}
        <p>Foodoscope. All rights reserved.</p>

      </div>
    </footer>
  );
}
