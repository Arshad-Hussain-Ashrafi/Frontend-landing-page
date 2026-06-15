import React from 'react'
import { CiGlobe } from "react-icons/ci";

const footerLinks = {
  Product: ["Features", "Pricing", "Security", "Updates"],
  Company: ["About", "Blog", "Careers", "Press"],
  Resources: ["Documentation", "Help Center", "Community", "API"],
  Legal: ["Privacy", "Terms", "Cookie Policy", "Licenses"]
};

export default function Footer() {
  return (
    <>
      <footer className='bg-gray-900 text-gray-300'>
        <div className="container mx-auto px-4 py-16">
          <div className="grid md:grid-cols-2 lg:grid-cols-6 gap-8 mb-12">
            <div className="lg:col-span-2">
              <div className="flex items-center gap-2 mb-4">
                <CiGlobe className="size-8 text-blue-500" />
                <span className='text-2xl text-white'> YourBrand </span>
              </div>
              <p className='text-gray-400 mb-4'>
                Building the future of modern web applications, one line of code at a time.
              </p>
            </div>
            {Object.entries(footerLinks).map(([category, Links]) => (
              <div key={category}>
                <h3 className='text-white mb-4 font-semibold text-lg'> {category} </h3>
                <ul className='space-y-2'> {Links.map((link) => (
                  <li key={link}>
                    <a href="#" className='text-gray-400 hover:text-white transition-colors'> {link} </a>
                  </li>
                ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="border-t border-gray-800 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <p className='text-gray-400 text-sm'>
                © 2026 YourBrand. All rights reserved.
              </p>
              <div className="flex gap-6">
                <a href="#" className='text-gray-400 hover:text-white transition-colors'>
                  Twitter
                </a>
                <a href="#" className='text-gray-400 hover:text-white transition-colors'>
                  LinkedIn
                </a>
                <a href="#" className='text-gray-400 hover:text-white transition-colors'>
                  GitHub
                </a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </>
  )
}
