import React, { useState, useEffect, useCallback } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Navbar,
  Dropdown,
  Avatar,
  Button,
  Badge,
  DarkThemeToggle,
  Flowbite,
  Tooltip,
} from "flowbite-react";
import logo_2 from "../assets/logo_2.png";
import { useAuth } from "../context/AuthContext";
import { Link as SmoothLink, animateScroll as scroll } from "react-scroll";
import LoginModal from "../modals/LoginModal";
import AnimatedTokenDisplay from "./AnimatedTokenDisplay";

function NavigationLaptop({ stay, userInfo, logout, linkDashboardTo }) {
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/');
    } catch (error) {
      console.error('Logout failed:', error);
      navigate('/');
    }
  };

  return (
    <Navbar
      fluid={true}
      className={`border bg-white ${
        stay
        ? "fixed bg-opacity-90 dark:bg-opacity-90 backdrop-blur-md dark:backdrop-blur-md shadow-xl w-[calc(100%-2rem)] p-4 -translate-x-1/2 lg:max-w-7xl left-1/2 top-6 rounded-[30px] transition-all duration-300"
        : "bg-opacity-90 dark:bg-opacity-90 backdrop-blur-md dark:backdrop-blur-md shadow-xl absolute-position w-[calc(100%-2rem)] p-4 -translate-x-1/2 lg:max-w-7xl left-1/2 top-6 rounded-[30px] transition-all duration-300"
      } z-10`}
    >
      <Navbar.Brand href="/" className="flex items-center">
        <img src={logo_2} className="mr-3 h-6 sm:h-9" alt="Flowbite Logo" />
        <span className="self-center whitespace-nowrap text-xl font-semibold">
          <span className="text-green-500">Foodo</span>
          <span className="text-gray-600 dark:text-gray-400">scope</span>
        </span>
      </Navbar.Brand>

      {userInfo ? (
        <div className="flex items-center gap-4 md:order-2">
          {userInfo.tokens !== undefined && (
            <AnimatedTokenDisplay value={userInfo.tokens} />
          )}

          <Flowbite>
            <DarkThemeToggle />
          </Flowbite>

          <Dropdown arrowIcon={false} inline={true} label={<Avatar rounded />}>
            <Dropdown.Header>
              <span className="block truncate text-sm font-medium mb-2">
                {userInfo.email}
              </span>
              {("isAdmin" in userInfo || userInfo.isModerator) && (
                <Badge
                  color={(() => {
                    if ("isAdmin" in userInfo) return "purple";
                    if (userInfo.isModerator) return "pink";
                  })()}
                  size="sm"
                  className="w-fit"
                >
                  {(() => {
                    if ("isAdmin" in userInfo) return "Admin";
                    if (userInfo.isModerator) return "Moderator";
                  })()}
                </Badge>
              )}
            </Dropdown.Header>
            <Dropdown.Item onClick={handleLogout}>
              <span className="text-red-600 font-bold dark:text-red-500">
                Log out
              </span>
            </Dropdown.Item>
          </Dropdown>
          <Navbar.Toggle />
        </div>
      ) : (
        <div className="flex gap-1 md:gap-3 md:order-2">
          <Flowbite>
            <DarkThemeToggle className="rounded-full" />
          </Flowbite>
          <Link to="/signup">
            <Button pill="true" color="light" className="hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors duration-200">Signup</Button>
          </Link>
          <Link to='/login'>
            <Button pill="true" color="light" className="hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors duration-200">Login</Button>
          </Link>
        </div>
      )}

      {userInfo ? (
        <Navbar.Collapse>
          <Navbar.Link>
            <Link to="/" className="hover:text-green-500 transition-colors duration-200">
              Home
            </Link>
          </Navbar.Link>
          <Navbar.Link>
            <a
              href="/playground"
              rel="noopener noreferrer"
              className="hover:text-green-500 transition-colors duration-200"
            >
              Playground
            </a>
          </Navbar.Link>
          <Navbar.Link>
            <a
              href="/analytics"
              rel="noopener noreferrer"
              className="hover:text-green-500 transition-colors duration-200"
            >
              Analytics
            </a>
          </Navbar.Link>
          <Navbar.Link>
            <Link
              to={linkDashboardTo(userInfo)}
              className="hover:text-green-500 transition-colors duration-200"
            >
              Dashboard
            </Link>
          </Navbar.Link>
        </Navbar.Collapse>
      ) : (
        <Navbar.Collapse>
          <Navbar.Link>
            <SmoothLink to="hero" className="hover:text-green-500 transition-colors duration-200">
              Home
            </SmoothLink>
          </Navbar.Link>
          <Navbar.Link>
            <SmoothLink
              to="about"
              offset={-87}
              smooth={true}
              className="hover:text-green-500 transition-colors duration-200"
            >
              About
            </SmoothLink>
          </Navbar.Link>
          <Navbar.Link>
            <SmoothLink
              to="pricing"
              offset={-87}
              smooth={true}
              className="hover:text-green-500 transition-colors duration-200"
            >
              Pricing
            </SmoothLink>
          </Navbar.Link>
          <Navbar.Link>
            <SmoothLink
              to="faq"
              offset={-87}
              smooth={true}
              className="hover:text-green-500 transition-colors duration-200"
            >
              FAQs
            </SmoothLink>
          </Navbar.Link>
          <Navbar.Link>
            <SmoothLink
              to="contact"
              offset={-38}
              smooth={true}
              className="hover:text-green-500 transition-colors duration-200"
            >
              Contact
            </SmoothLink>
          </Navbar.Link>
        </Navbar.Collapse>
      )}
    </Navbar>
  );
}

function NavigationMobile({ stay, userInfo, logout, linkDashboardTo }) {
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/');
    } catch (error) {
      console.error('Logout failed:', error);
      navigate('/');
    }
  };

  return (
    <Navbar
      fluid={true}
      className={`border bg-white ${
        stay
        ? "fixed bg-opacity-90 dark:bg-opacity-90 backdrop-blur-md dark:backdrop-blur-md shadow-xl w-[calc(100%-2rem)] p-4 -translate-x-1/2 lg:max-w-7xl left-1/2 top-6 rounded-[30px] transition-all duration-300"
        : "bg-opacity-90 dark:bg-opacity-90 backdrop-blur-md dark:backdrop-blur-md shadow-xl absolute-position w-[calc(100%-2rem)] p-4 -translate-x-1/2 lg:max-w-7xl left-1/2 top-6 rounded-[30px] transition-all duration-300"
      } z-10`}
    >
      <Navbar.Brand href="/" className="">
        <img src={logo_2} className="mr-3 h-6 sm:h-9" alt="Flowbite Logo" />
      </Navbar.Brand>

      {userInfo ? (
        <div className="flex items-center gap-2 md:order-2">
          {userInfo.tokens !== undefined && (
            <>
              <div className="md:hidden">
                <AnimatedTokenDisplay value={userInfo.tokens} />
              </div>
              <div className="hidden md:block">
                <AnimatedTokenDisplay value={userInfo.tokens} />
              </div>
            </>
          )}

          {("isAdmin" in userInfo || userInfo.isModerator) && (
            <Badge
              color={(() => {
                if ("isAdmin" in userInfo) return "purple";
                if (userInfo.isModerator) return "pink";
              })()}
              size="sm"
            >
              {(() => {
                if ("isAdmin" in userInfo) return "Admin";
                if (userInfo.isModerator) return "Moderator";
              })()}
            </Badge>
          )}

          <Dropdown
            arrowIcon={false}
            inline={true}
            label={
              <Avatar
                alt="User settings"
                img="https://cdn.pixabay.com/photo/2016/08/08/09/17/avatar-1577909_960_720.png"
                rounded={true}
              />
            }
          >
            <Dropdown.Header>
              <span className="block truncate text-sm font-medium">
                {userInfo.email}
              </span>
            </Dropdown.Header>
            <Dropdown.Item onClick={handleLogout}>
              <span className="text-red-600 font-bold dark:text-red-500">
                Log out
              </span>
            </Dropdown.Item>
          </Dropdown>
          <Navbar.Toggle />
        </div>
      ) : (
        <div>
          <Navbar.Toggle />
        </div>
      )}

      {userInfo ? (
        <Navbar.Collapse>
          <Navbar.Link>
            <Link to="/" className="hover:text-green-500 transition-colors duration-200">
              Home
            </Link>
          </Navbar.Link>
          <Navbar.Link>
            <Link
              to={linkDashboardTo(userInfo)}
              className="hover:text-green-500 transition-colors duration-200"
            >
              Dashboard
            </Link>
          </Navbar.Link>
          <Navbar.Link>
            <Link
              to="/playground"
              className="hover:text-green-500 transition-colors duration-200"
            >
              Playground
            </Link>
          </Navbar.Link>
          <Navbar.Link>
            <Link
              to="/analytics"
              className="hover:text-green-500 transition-colors duration-200"
            >
              Analytics
            </Link>
          </Navbar.Link>
          <Flowbite>
            <DarkThemeToggle />
          </Flowbite>
        </Navbar.Collapse>
      ) : (
        <Navbar.Collapse>
          <Navbar.Link>
            <SmoothLink to="hero" className="hover:text-green-500 transition-colors duration-200">
              Home
            </SmoothLink>
          </Navbar.Link>
          <Navbar.Link>
            <SmoothLink
              to="about"
              smooth={true}
              className="hover:text-green-500 transition-colors duration-200"
            >
              About
            </SmoothLink>
          </Navbar.Link>
          <Navbar.Link>
            <SmoothLink
              to="pricing"
              smooth={true}
              className="hover:text-green-500 transition-colors duration-200"
            >
              Pricing
            </SmoothLink>
          </Navbar.Link>
          <Navbar.Link>
            <SmoothLink to="faq" smooth={true} className="hover:text-green-500 transition-colors duration-200">
              FAQs
            </SmoothLink>
          </Navbar.Link>
          <Navbar.Link>
            <SmoothLink
              to="contact"
              smooth={true}
              className="hover:text-green-500 transition-colors duration-200"
            >
              Contact
            </SmoothLink>
          </Navbar.Link>

          <div className="flex justify-between mt-4">
            <Flowbite>
              <DarkThemeToggle className="rounded-full" />
            </Flowbite>
            <div className="flex flex-row gap-2">
              <LoginModal />
              <Link to="/signup">
                <Button pill="true" className="hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors duration-200">Signup</Button>
              </Link>
            </div>
          </div>
        </Navbar.Collapse>
      )}
    </Navbar>
  );
}

export default function Navigation({ stay }) {
  const { getProfile, logout, fetchProfile } = useAuth();
  const [screenWidth, setScreenWidth] = useState(window.innerWidth);
  const [userInfo, setUserInfo] = useState(() => {
    const cachedUser = JSON.parse(localStorage.getItem("userInfo"));
    return cachedUser || null;
  });
  const [tokens, setTokens] = useState(() => {
    const cachedUser = JSON.parse(localStorage.getItem("userInfo"));
    return cachedUser?.tokens || 0;
  });
  const [isLoading, setIsLoading] = useState(true);

  const updateProfile = useCallback(async () => {
    try {
      await fetchProfile();
      const updatedProfile = getProfile();
      if (updatedProfile) {
        setUserInfo(updatedProfile);
        if (updatedProfile.tokens !== undefined) {
          setTokens(updatedProfile.tokens);
        }
      }
    } catch (error) {
      console.error('Error fetching profile:', error);
      setUserInfo(null);
    } finally {
      setIsLoading(false);
    }
  }, [fetchProfile, getProfile]);

  useEffect(() => {
    function handleScreenSize() {
      setScreenWidth(window.innerWidth);
    }

    window.addEventListener("resize", handleScreenSize);
    return () => {
      window.removeEventListener("resize", handleScreenSize);
    };
  }, []);

  useEffect(() => {
    const token = localStorage.getItem("jwtToken");
    if (token) {
      updateProfile();
    } else {
      setIsLoading(false);
    }
  }, [updateProfile]);

  useEffect(() => {
    if (userInfo) {
      const intervalId = setInterval(() => {
        updateProfile();
      }, 5000);
      
      return () => clearInterval(intervalId);
    }
  }, [userInfo, updateProfile]);

  const linkDashboardTo = (userInfo) => {
    if (!userInfo) return '/';
    if ("isAdmin" in userInfo || userInfo.isModerator) {
      return "/admin";
    }
    return "/user";
  };

  return (
    <>
      {screenWidth > 768 ? (
        <NavigationLaptop
          stay={stay}
          userInfo={userInfo ? {...userInfo, tokens} : null}
          logout={logout}
          linkDashboardTo={linkDashboardTo}
        />
      ) : (
        <NavigationMobile
          stay={stay}
          userInfo={userInfo ? {...userInfo, tokens} : null}
          logout={logout}
          linkDashboardTo={linkDashboardTo}
        />
      )}
    </>
  );
}
