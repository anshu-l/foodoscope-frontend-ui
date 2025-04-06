import React, { useState, useMemo, useEffect, useRef } from "react";
import SwaggerUI from "swagger-ui-react";
import "swagger-ui-react/swagger-ui.css";
import apiDoc from "./apidocs.json";
import './swagger_style.css';
import Navigation from "../../components/Navigation";
import { FiSearch } from "react-icons/fi";
import { useAuth } from "../../context/AuthContext";
import { Flowbite } from "flowbite-react";

export default function SustainableDbPlayground() {
  const [searchTerm, setSearchTerm] = useState("");
  const { fetchProfile, lastUpdated } = useAuth();
  const [navigationKey, setNavigationKey] = useState(Date.now());
  const apiCallTimeoutRef = useRef(null);
  const [isDarkMode, setIsDarkMode] = useState(() => {
    return document.documentElement.classList.contains('dark') || localStorage.getItem('theme') === 'dark';
  });

  useEffect(() => {
    const onThemeChange = () => {
      setIsDarkMode(document.documentElement.classList.contains('dark'));
    };
    
    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        if (mutation.attributeName === 'class') {
          onThemeChange();
        }
      });
    });
    
    observer.observe(document.documentElement, { attributes: true });
    
    onThemeChange();
    
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.documentElement.dataset.swaggerTheme = isDarkMode ? 'dark' : 'light';
    
    const swaggerContainer = document.querySelector('.swagger-container');
    if (swaggerContainer) {
      if (isDarkMode) {
        swaggerContainer.classList.add('dark-mode');
      } else {
        swaggerContainer.classList.remove('dark-mode');
      }
    }
  }, [isDarkMode]);

  const filteredApiDoc = useMemo(() => {
    if (!searchTerm) return apiDoc;

  const filteredPaths = Object.keys(apiDoc.paths).reduce((acc, path) => {
        if (path.toLowerCase().includes(searchTerm.toLowerCase())) {
          acc[path] = apiDoc.paths[path];
        }
        return acc;
      }, {});
  
      return { ...apiDoc, paths: filteredPaths };
    }, [searchTerm]);

  useEffect(() => {
    setNavigationKey(lastUpdated);
  }, [lastUpdated]);

  const handleApiResponse = (res) => {
    if (apiCallTimeoutRef.current) {
      clearTimeout(apiCallTimeoutRef.current);
    }

    if (res.status >= 200 && res.status < 300) {
      apiCallTimeoutRef.current = setTimeout(() => {
        fetchProfile();
      }, 500);
    }
    return res;
  };

  return (
    <Flowbite theme={{ dark: isDarkMode }}>
      <Navigation key={navigationKey} stay={true} />
      <div className={`swagger-container ${isDarkMode ? 'dark-mode' : ''}`}>
        <div className="search-container">
          <div className="search-wrapper">
            <FiSearch className="search-icon" size={20} />
            <input
              type="text"
              placeholder="Search endpoints"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="api-search-input"
            />
          </div>
        </div>

        <div className={`swagger-wrapper ${isDarkMode ? 'dark-mode' : ''}`}>
          <SwaggerUI
            spec={filteredApiDoc}
            requestInterceptor={(req) => {
              if (req.headers.Authorization && !req.headers.Authorization.startsWith("Bearer ")) {
                req.headers.Authorization = `Bearer ${req.headers.Authorization}`;
              }
              return req;
            }}
            responseInterceptor={handleApiResponse}
          />
        </div>
      </div>
    </Flowbite>
  );
}