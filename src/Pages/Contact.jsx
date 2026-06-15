import { Mail, MapPin, Phone } from 'lucide-react'
import React from 'react'

export default function Contact() {
  return (
    <>
      <div className="py-24">
        <div className="container mx-auto px-4 mb-16">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className='text-5xl lg:text-6xl mb-6 font-semibold'> Get in Touch </h1>
            <p className='text-xl text-gray-600'>
              Have a question or want to work together? We'd love to hear from you.
            </p>
          </div>
        </div>

        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <div className="lg:col-span-1 space-y-6">
              <div className="p-6 border border-gray-200 rounded-2xl bg-white">
                <div className="flex gap-4 items-start">
                  <div className="p-3 bg-blue-100 rounded-full">
                    <Mail className='size-6 text-blue-600' />
                  </div>
                  <div>
                    <h3 className='text-xl mb-2'> Email </h3>
                    <p className='text-gray-600'> hello@company.com </p>
                    <p className='text-gray-600'> support@company.com </p>
                  </div>
                </div>
              </div>

              <div className="p-6 border border-gray-200 rounded-2xl bg-white">
                <div className="flex gap-4 items-start">
                  <div className="p-3 bg-blue-100 rounded-full">
                    <Phone className='size-6 text-blue-600' />
                  </div>
                  <div>
                    <h3 className='text-xl mb-2'> Phone </h3>
                    <p className='text-gray-600'> +1 (555) 123-4567 </p>
                    <p className='text-gray-600'> Mon-Fri, 9am-6pm EST </p>
                  </div>
                </div>
              </div>

              <div className="p-6 border border-gray-200 rounded-2xl bg-white">
                <div className="flex gap-4 items-start">
                  <div className="p-3 bg-blue-100 rounded-full">
                    <MapPin className='size-6 text-blue-600' />
                  </div>
                  <div>
                    <h3 className='text-xl mb-2'> Office </h3>
                    <p className='text-gray-600'> 123 Business Street </p>
                    <p className='text-gray-600'> San Francisco, CA 94102 </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-2">
              <div className="p-8 border border-gray-200 rounded-2xl bg-white">
                <h2 className='text-3xl mb-6 font-semibold'> Send us a message </h2>
                <form>
                  <div className="grid md:grid-cols-2 gap-6 mb-6">
                    <div>
                      <label
                        htmlFor="firstName"
                        className='block text-sm mb-2 font-semibold'>
                        First Name
                      </label>
                      <input
                        type="text"
                        className='w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600'
                        placeholder='Enter First Name'
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="lastName"
                        className='block text-sm mb-2 font-semibold'>
                        Last Name
                      </label>
                      <input
                        type="text"
                        className='w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600'
                        placeholder='Enter Last Name'
                      />
                    </div>
                  </div>

                  <div>
                      <label
                        htmlFor="email"
                        className='block text-sm mb-2 font-semibold'>
                        Email
                      </label>
                      <input
                        type="email"
                        className='w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 mb-6'
                        placeholder='Enter Your mail'
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="subject"
                        className='block text-sm mb-2 font-semibold'>
                        Subject
                      </label>
                      <input
                        type="text"
                        className='w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 mb-6'
                        placeholder='Enter Your Subject'
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="message"
                        className='block text-sm mb-2 font-semibold'>
                        Message
                      </label>
                      <textarea
                        type="text"
                        rows={6}
                        className='w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 mb-6'
                        placeholder='Enter Your Message'
                      />
                    </div>
                    <button 
                    type='submit'
                    className='w-full text-white bg-blue-600 py-3 rounded-lg hover:bg-blue-700 transition-colors'>
                      Send Message
                    </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
