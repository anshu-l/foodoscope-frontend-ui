import React from 'react'
import { Link } from "react-router-dom";
import { Navbar, Dropdown, Avatar, Button, Badge, DarkThemeToggle, Flowbite } from 'flowbite-react';
import logo from '../assets/logo.png'
import { useAuth } from '../context/AuthContext';
import { Link as SmoothLink, animateScroll as scroll } from "react-scroll";

export default function Navigation({ stay }) {
  const {getProfile, logout} = useAuth();
  const userInfo = getProfile();

	return (
		<Navbar
        fluid={false}
        rounded={true}
        className={`w-full ${stay ? 'fixed': ''} z-10 border-b-2`}
      >
        <Navbar.Brand href="https://cosylab.iiitd.edu.in/">
          <img
            src={logo}
            className="mr-3 h-6 sm:h-9"
            alt="Flowbite Logo"
          />
          <span className="self-center whitespace-nowrap text-xl font-semibold dark:text-white">
            CoSyLab API
          </span>
        </Navbar.Brand>
        {
          userInfo 
          ? <div className="flex items-center gap-4 md:order-2">
              <Flowbite>
                <DarkThemeToggle />
              </Flowbite>
              { (('isAdmin' in userInfo) || userInfo.isModerator) &&
                <Badge
                  color={
                    ( () => {
                      if ('isAdmin' in userInfo) return 'purple';
                      if (userInfo.isModerator) return 'pink';
                    })()
                  }
                  size="lg"
                >
                  {( () => {
                      if ('isAdmin' in userInfo) return 'Admin';
                      if (userInfo.isModerator) return 'Moderator';
                    } )()
                  }
                </Badge>
              }
              <Dropdown
                arrowIcon={false}
                inline={true}
                label={<Avatar alt="User settings" img="https://cdn.pixabay.com/photo/2016/08/08/09/17/avatar-1577909_960_720.png" rounded={true}/>}
              >
                <Dropdown.Header>
                  <span className="block truncate text-sm font-medium">
                    {userInfo.email}
                  </span>
                </Dropdown.Header>
                <Dropdown.Item className='text-red-600 dark:text-red-600 font-bold' onClick={logout}>
                  Log out
                </Dropdown.Item>
              </Dropdown>
              <Navbar.Toggle />
            </div>
          
          : <div className="flex gap-1 md:gap-3 md:order-2">
              <Flowbite>
                <DarkThemeToggle />
              </Flowbite>

              <Link to='/login'>
                <Button color="light">
                  Login
                </Button>
              </Link>
              <Link to='/signup'>
                <Button>
                  Signup
                </Button>
              </Link>
            </div>
        }
        
        { (() => {
            if (userInfo && (('isAdmin' in userInfo) || userInfo.isModerator)) {
              return <Navbar.Collapse>
                <Navbar.Link>
                  <Link to="/">
                    Home
                  </Link>
                </Navbar.Link>
                <Navbar.Link>
                  <SmoothLink to="/admin" className="underline underline-offset-4 hover:text-orange-700">
                    Go to Dashboard
                  </SmoothLink>
                </Navbar.Link>
              </Navbar.Collapse>
            } 

            else if (userInfo) {
              return <Navbar.Collapse>
                <Navbar.Link>
                  <Link to="/">
                    Home
                  </Link>
                </Navbar.Link>
                <Navbar.Link>
                  <Link to="/user" className="underline underline-offset-4 hover:text-orange-700">
                    Go to Dashboard
                  </Link>
                </Navbar.Link>
              </Navbar.Collapse>
            }

            else {
              return <Navbar.Collapse>
                <Navbar.Link>
                  <SmoothLink to="/">
                    Home
                  </SmoothLink>
                </Navbar.Link>
                <Navbar.Link>
                  <SmoothLink to="about" smooth={true} className='hover:cursor-pointer'>
                    About
                  </SmoothLink>
                </Navbar.Link>
                <Navbar.Link>
                  <SmoothLink to="pricing" smooth={true} className='hover:cursor-pointer'>
                    Pricing
                  </SmoothLink>
                </Navbar.Link>
                <Navbar.Link>
                  <SmoothLink to="contact" smooth={true} className='hover:cursor-pointer'>
                    Contact
                  </SmoothLink>
                </Navbar.Link>
              </Navbar.Collapse>
            }
          })()
        }
      </Navbar>
	)
}
