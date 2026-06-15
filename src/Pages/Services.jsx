import { BarChart, Cloud, Lock, Server, Settings, Shield, Zap } from 'lucide-react'
import React from 'react'

const services = [
  {
    icon: Zap,
    title: "Digital Transformation",
    description: "Transform your business with cutting-edge digital solutions that streamline operations and boost productivity.",
    features: [
      "Process Automation",
      "Cloud Migration",
      "Digital Strategy",
      "Technology Consulting",
    ],
  },
  {
    icon: Shield,
    title: "Cybersecurity",
    description: "Protect your business with comprehensive security solutions that safeguard your data and systems.",
    features: [
      "Threat Detection",
      "Security Audits",
      "Compliance Management",
      "Incident Response",
    ],
  },
  {
    icon: BarChart,
    title: "Data Analytics",
    description: "Unlock the power of your data with advanced analytics and business intelligence solutions.",
    features: [
      "Business Intelligence",
      "Predictive Analytics",
      "Data Visualization",
      "Real-time Reporting",
    ],
  },
  {
    icon: Cloud,
    title: "Cloud Services",
    description: "Leverage the power of the cloud with scalable, secure, and cost-effective cloud solutions.",
    features: [
      "Cloud Infrastructure",
      "Cloud Storage",
      "Cloud Security",
      "Cloud Migration",
    ],
  },
  {
    icon: Settings,
    title: "Custom Development",
    description: "Build tailored solutions that perfectly fit your business needs with our expert development team.",
    features: [
      "Web Development",
      "Mobile Apps",
      "API Integration",
      "Custom Software",
    ],
  },
  {
    icon: Lock,
    title: "IT Support",
    description: "Get reliable 24/7 IT support to keep your systems running smoothly and your team productive.",
    features: [
      "24/7 Monitoring",
      "Help Desk Support",
      "System Maintenance",
      "Technical Training",
    ],
  },
]

export default function Services() {
  return (
    <>
      <section className='py-24'>
        <div className="container mx-auto px-4 mb-24">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className='text-5xl lg:text-6xl mb-6 font-semibold'> Our Services </h1>
            <p className='text-xl text-gray-600'>
              Comprehensive solutions designed to help your business thrive in the digital age.
            </p>
          </div>
        </div>

        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {services.map((service, index) => (
              <div key={index} className="p-8 border border-gray-200 rounded-2xl hover:shadow-2xl transition-all duration-300 bg-white">
                <div className="inline-flex items-center justify-center p-4 bg-blue-100 rounded-full mb-6">
                  <service.icon className='size-8 text-blue-600' />
                </div>
                <h3 className='text-2xl mb-4'> {Server.title} </h3>
                <p className='text-gray-600 mb-6'> {service.description} </p>
                <ul className='space-y-2'>
                  {service.features.map((feature, idx) => (
                    <li key={idx} className='flex items-center text-gray-700'>
                      <div className="size-1.5 bg-blue-600 rounded-full mr-3" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <section className='py-24 bg-white'>
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-12 text-center text-white">
              <h2 className="text-4xl mb-4">
                Ready to Get Started?
              </h2>
              <p className="text-xl mb-8 opacity-90">
                Let's discuss how our services can help transform
                your business.
              </p>
              <div className="flex gap-4 justify-center flex-wrap">
                <button className="px-8 py-3 bg-white text-blue-600 rounded-lg hover:bg-gray-100 transition-colors">
                  Contact Us
                </button>
                <button className="px-8 py-3 border-2 border-white text-white rounded-lg hover:bg-white hover:text-blue-600 transition-colors">
                  Learn More
                </button>
              </div>
            </div>
          </section>
        </div>
      </section>
    </>
  )
}