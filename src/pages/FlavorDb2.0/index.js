import React, { useState, useMemo } from "react";
import SwaggerUI from "swagger-ui-react";
import "swagger-ui-react/swagger-ui.css";
import apiDoc from "./apidocs.json";
import './swagger_style.css';
import Navigation from "../../components/Navigation";

export default function FlavorDbPlayground() {
  const [searchTerm, setSearchTerm] = useState("");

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
        <div style={{ 
              position:'absolute',
              right:'2rem',
              top:'15rem',
              justifyContent: 'center',
              display: 'flex',
              alignItems: 'center'
              }}>
          <input
            type="text"
            placeholder="Search APIs..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{
              border: '2px solid #4A90E2',
              padding: '10px 15px',
              width: '30vw',
              borderRadius: '5px',
              fontSize: '16px',
              color: '#ccc',
              backgroundColor: 'transparent',
              boxShadow: 'none',
              outline: 'none',  
              transition: 'all 0.3s ease',
              caretColor: '#ccc',
            }}
                     
          />
        </div>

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