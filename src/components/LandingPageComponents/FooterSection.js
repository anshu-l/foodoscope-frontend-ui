import fullLightLogo from "../../assets/white-logo.png";
import fullDarkLogo from "../../assets/black-logo.png";
import logo_2 from "../../assets/logo_2.png";
import logo_2_withname from "../../assets/logo_2_withname.png";

export default function FooterSection({ content }) {
  return (
    // <footer className="bg-gray-50 dark:bg-gray-800">
    //   <div className="container flex flex-col items-center justify-between px-6 py-16 mx-auto space-y-4 sm:space-y-0 sm:flex-row">
    //     <a href="https://foodoscope.com/">
    //       <img
    //         className="w-auto h-7 mix-blend-multiply dark:hidden"
    //         src={fullLightLogo}
    //         alt="Foodoscope IIIT Delhi Logo"
    //       />

    //       {/*Previous Logo of Foodoscope in Footer*/}
    //       {/* <img
    //         className="w-auto h-7 hidden dark:block dark:mix-blend-screen"
    //         src={fullDarkLogo}
    //         alt="Foodoscope IIIT Delhi Logo"
    //       /> */}

    //       {/* New Logo of Foodoscope in Footer */}
    //       <img src={logo_2} className="mr-3 h-6 sm:h-9" alt="Flowbite Logo" />
    //    <span className="self-center whitespace-nowrap text-xl font-semibold">
    //    <span className="text-green-500">Foodo</span>
    //    <span className="text-[#D7D7D7]">scope</span>
    //    <span className="text-green-500">.</span>
    //    </span>
    //     </a>
    //     <p className="text-sm text-gray-600 dark:text-gray-300">
    //       {content.footer.message}
    //     </p>
    //   </div>
    // </footer>
    <footer className="bg-gray-50 dark:bg-gray-800">
  <div className="container flex flex-col items-center justify-between px-6 py-16 mx-auto space-y-4 sm:space-y-0 sm:flex-row">
    <a href="https://foodoscope.com/" className="flex items-center space-x-2">
      {/* <img
        className="w-auto h-7 mix-blend-multiply dark:hidden"
        src={fullLightLogo}
        alt="Foodoscope IIIT Delhi Logo"
      /> */}

      {/* New Logo of Foodoscope in Footer */}
      <img src={logo_2} className="mr-3 h-6 sm:h-9" alt="Flowbite Logo" />
      
      <span className="self-center whitespace-nowrap text-xl font-semibold">
        <span className="text-green-500">Foodo</span>
        <span className="text-[#D7D7D7]">scope</span>
        <span className="text-green-500">.</span>
      </span>
    </a>
    <p className="text-sm text-gray-600 dark:text-gray-300">
      {content.footer.message}
    </p>
  </div>
</footer>

  );
}
