import { TypeAnimation } from "react-type-animation";
import { Link } from "react-scroll";
import { Parallax } from "react-parallax";
import { useEffect, useState } from "react";


export default function HeroSection({ content }) {

  const [users, setUsers] = useState(7800);

useEffect(() => {
  const interval = setInterval(() => {
    setUsers((prev) => prev + Math.floor(Math.random() * 3));
  }, 2000);

  return () => clearInterval(interval);
}, []);

  return (
    <section id="hero" className="relative w-full h-screen overflow-hidden">
      {/* Background video */}
      <div className="fixed top-0 left-0 w-full h-screen -z-10">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover"
        >
          <source src="/assets/video1.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        {/* Gradient overlay at bottom */}
        <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-gray-900 to-transparent z-0" />

      </div>

      {/* Parallax effect on overlay content */}
      <Parallax strength={300}>
        <div className="flex items-center justify-center w-full h-screen bg-gray-900/60">
          <div className="text-center px-4">
            <h1 className="text-3xl mt-24 font-semibold text-white lg:text-4xl">
              {content.hero.heading}{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-red-500 to-yellow-500 animate-text">
                <TypeAnimation
                  sequence={content.hero.typewriterWordsList}
                  cursor={true}
                  repeat={Infinity}
                />
              </span>
            </h1>
            <p className="mt-4 text-xl text-white">{content.hero.subheading}</p>
            
            <p className="mt-2 text-white text-sm animate-fade-in">
            📊 Over <span className="font-bold text-yellow-400">{users.toLocaleString()}+</span> developers served
            </p>


            <Link to="about" offset={-87} smooth={true}>
              <button
                type="button"
                className="text-white rounded-full px-5 py-2 mt-8 text-lg font-medium bg-gradient-to-r from-red-500 via-red-500 to-red-800 transition-colors duration-300 transform hover:bg-gradient-to-br focus:ring-4 focus:outline-none focus:ring-red-300 dark:focus:ring-red-800 text-center mr-2 mb-2"
              >
                {content.hero.button}
              </button>
            </Link>
          </div>
        </div>
      </Parallax>
    </section>
  );
}
