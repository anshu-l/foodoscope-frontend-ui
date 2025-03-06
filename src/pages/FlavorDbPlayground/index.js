import React, { useState, useMemo } from "react";
import SwaggerUI from "swagger-ui-react";
import "swagger-ui-react/swagger-ui.css";
import apiDoc from "./apidocs.json";
import './swagger_style.css';

import Navigation from "../../components/Navigation";

export default function FlavorDbPlayground() {
  const [searchTerm, setSearchTerm] = useState("");

  // Function to filter API endpoints based on search term
  const filteredApiDoc = useMemo(() => {
    if (!searchTerm) return apiDoc; // If no search term, return original API doc

    const filteredPaths = Object.keys(apiDoc.paths).reduce((acc, path) => {
      if (path.toLowerCase().includes(searchTerm.toLowerCase())) {
        acc[path] = apiDoc.paths[path]; // Keep matching paths
      }
      return acc;
    }, {});

    return { ...apiDoc, paths: filteredPaths }; // Return modified API doc
  }, [searchTerm]);

  return (
    <>
      <Navigation stay={false} />
      <div
        style={{
          padding: '2rem',
          background: 'linear-gradient(to left, #1a202c, #2d3748, #2b6cb0)',
          color: 'white',
          minHeight: '100vh',
        }}
      >
        {/* Search Input */}
        <div style={{ justifyContent: 'center',
              display: 'flex',
              alignItems: 'center', marginBottom: '1rem', marginTop: '5rem', paddingLeft: '1rem', paddingRight: '1rem' }}>
          <input
            type="text"
            placeholder="Search APIs..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
           style={{
              border: '2px solid #ccc',
              padding: '10px',
              width: '80%',
              borderRadius: '5px',
              fontSize: '16px',
              color: '#333',
              
            }}
          />
        </div>

        {/* Swagger UI with Filtered API */}
        <SwaggerUI
          spec={filteredApiDoc}
          requestInterceptor={(req) => {
            if (req.headers.Authorization && !req.headers.Authorization.startsWith("Bearer ")) {
              req.headers.Authorization = `Bearer ${req.headers.Authorization}`;
            }
            return req;
          }}
        />
      </div>
    </>
  );
}