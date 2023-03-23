import React from 'react'
import Navigation from '../components/Navigation'

export default function LandingPage() {
  return (
    <div className="h-screen flex flex-col">
      <Navigation/>
      <div className="w-full bg-center bg-cover grow bg-[url('assets/hero_background.jpg')]">
				<div className="flex items-center justify-center w-full h-full bg-gray-900/40">
					<div className="text-center">
						<h1 className="text-3xl font-semibold text-white lg:text-4xl">Build your next <span className="text-blue-400">Gastronomy</span> project</h1>
					</div>
				</div>
  		</div>
		</div>
  )
}
