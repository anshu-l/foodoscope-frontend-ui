import fullLogo from "../../assets/cosylab_logo_full.png";

export default function FooterSection({ content }) {
  return (
    <footer className="bg-gray-50 dark:bg-gray-800">
      <div className="container flex flex-col items-center justify-between px-6 py-16 mx-auto space-y-4 sm:space-y-0 sm:flex-row">
        <a href="https://cosylab.iiitd.edu.in/">
          <img
            className="w-auto h-7"
            src={fullLogo}
            alt="CoSyLab IIIT Delhi logo"
          />
        </a>
        <p className="text-sm text-gray-600 dark:text-gray-300">
          {content.footer.message}
        </p>
      </div>
    </footer>
  );
}
