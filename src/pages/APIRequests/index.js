import React from 'react'
import SwaggerUI from "swagger-ui-react"
import "swagger-ui-react/swagger-ui.css"
import apiDoc from "./apidocs.json"

export default function APIRequests() {
  return (
    <>
    <SwaggerUI spec={apiDoc} />
    </>
  )
}
