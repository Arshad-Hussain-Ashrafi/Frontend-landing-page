import { Award, Heart, Target, Users } from 'lucide-react'
import React from 'react'
import { FiUsers } from 'react-icons/fi'

const values = [
  {
    icons: Target,
    title: "Our Mission",
    description: "To empower businesses with cutting-edge solutions that drive growth and innovation."
  },
  {
    icons: Heart,
    title: "Our Values",
    description: "Integrity, excellence, and customer success are at the core of everything we do."
  },
  {
    icons: Users,
    title: "Our Team",
    description: "A diverse group of passionate professionals dedicated to your success."
  },
  {
    icons: Award,
    title: "Our Achievement",
    description: "Recognized globally for innovation and customer satisfaction."
  },
];

export default function About() {
  return (
    <>
      <section>
        <div className="py-24">
          <div className="container mx-auto px-4 mb-24">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className='text-5xl lg:text-6xl mb-6 font-semibold'> About Us </h1>
              <p className='text-lg text-gray-600'>
                We're on a mission to revolutionize the way businesses operate with innovative solutions that drive real results.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="container mx-auto px-4 mb-24">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className='text-4xl mb-6'> Our Story </h2>
              <p className='text-lg tex-gray-600 mb-4'>
                Founded in 2020, we started with a simple idea: make technology accessible and powerful for everyone. What began as a small team of passionate innovators has grown into a global company serving thousands of customers worldwide.
              </p>
              <p className='text-lg tex-gray-600 mb-4'>
                Today, we're proud to be at the forefront of digital transformation, helping businesses of all sizes achieve their goals through cutting-edge solutions and exceptional service.
              </p>
              <p className='text-lg tex-gray-600 mb-4'>
                Our journey is just beginning, and we're excited about what the future holds.
              </p>
            </div>
            <div className="relative h-96 rounded-2xl overflow-hidden bg-gradient-to-br from-blue-100 to-purple-100 flex items-center justify-center">
              <FiUsers className='bg-blue-600 size-32 opacity-50 rounded-xl' />
            </div>
          </div>
        </div>
      </section>

      <section className='bg-gray-50 py-24'>
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className='text-4xl mb-4'> What Drives Us </h2>
            <p className='text-xl text-gray-600'>
              Our core values guide everything we do
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="text-center bg-white p-8 rounded-2xl">
                <div className="inline-flex items-center justify-center p-4 rounded-full bg-blue-100 mb-4">
                  <value.icons className="size-8 text-blue-600"/>
                </div>
                <h3 className='text-2xl mb-3'> {value.title} </h3>
                <p className='text-gray-600'> {value.description} </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="container mx-auto px-4 py-24">
          <div className="text-center mb-16">
            <h2 className='text-4xl mb-4'> Meet Our Team </h2>
            <p className='text-xl text-gray-600'>
              The talented people behind our success
              </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {["John Doe - CEO", "Jane Smith - CTO", "Mike Johnson - Design Head", "Sarah Williams - Marketing Head"].map((member, index) => (
              <div key={index} className="text-center">
                <div className="mb-4 relative h-64 rounded-2xl overflow-hidden bg-gradient-to-br from-blue-100 to-purple-100 flex items-center justify-center">
                  <Users className='size-20 text-blue-600 opacity-50'/>
                </div>
                <h3 className='text-xl mb-2'> {member.split(" - ")[0]} </h3>
                <p className='text-gray-600'> {member.split(" - ")[1]} </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
