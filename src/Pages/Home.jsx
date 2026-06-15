import React from 'react'
import { FaLongArrowAltRight } from "react-icons/fa";
import { BsLightningCharge } from "react-icons/bs";
import { MdOutlineSecurity } from "react-icons/md";
import { FiUsers } from "react-icons/fi";
import { LuRocket } from "react-icons/lu";
import { CiGlobe } from "react-icons/ci";
import { FaRegStar } from "react-icons/fa";

export default function Home() {
    return (
        <>
            <section className='bg-[#F6FAFE]'>
                <div className="container mx-auto px-4 py-20 relative">
                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        <div className="space-y-8 w-3xl">
                            <div className="inline-block">
                                <span className='bg-blue-100 rounded-full px-4 py-2 text-blue-700'>
                                    Welcome to the Future
                                </span>
                            </div>

                            <h1 className='text-5xl lg:text-7xl'>
                                Build Something <span className='text-blue-700'> Amazing </span> Today
                            </h1>

                            <p className='text-xl max-w-xl text-gray-600'>
                                Transform your ideas into reality with our cutting-edge platform.
                                Simple, powerful, and designed for modern creators.
                            </p>

                            <div className="flex flex-wrap gap-4">
                                <button className='bg-blue-600 hover:bg-blue-700 text-white flex items-center gap-3 p-2 rounded-lg'>
                                    Get Started <FaLongArrowAltRight />
                                </button>
                                <button className='outline p-2'>
                                    Learn More
                                </button>
                            </div>

                            <div className="flex gap-8 pt-8 items-center">
                                <div className="flex">
                                    <div className="flex -space-x-2">
                                        {[1, 2, 3, 4].map((i) => (
                                            <div
                                                key={i}
                                                className="size-10 rounded-full bg-gradient-to-br from-blue-400 to-purple-400 border-2 border-white"
                                            />
                                        ))}
                                    </div>
                                </div>
                                <div>
                                    <p>
                                        Trusted by <strong> 10,000+ </strong> users worldwide
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="relative">
                            <div className="absolute inset-0 bg-gradient-to-tr from-blue-400 to-purple-400 rounded-3xl blur-3xl opacity-20"></div>
                            <img className='relative rounded-3xl shadow-2xl w-full h-auto object-cover' src="https://images.unsplash.com/photo-1621743018966-29194999d736?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjB3b3Jrc3BhY2UlMjBkZXNrfGVufDF8fHx8MTc2NzU1MzMzN3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral" alt="modern workspace" />
                        </div>
                    </div>
                </div>
            </section>

            <section className='bg-[#FFFFFF] py-24'>
                <div className="container mx-auto px-4">
                    <div className="text-center mb-16">
                        <h2 className='text-4xl lg:text-5xl font-semibold mb-4'>
                            Everything You Need to <span className='text-blue-600'> Succeed </span>
                        </h2>
                        <p className='text-xl text-gray-600 max-w-2xl mx-auto'>
                            Powerful features designed to help you build, grow, and scale your business.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        <div className="p-8 hover:shadow-xl transition duration-300 hover:-translate-y-1 border border-gray-200 rounded-xl">
                            <BsLightningCharge className='bg-blue-100 size-12 rounded-xl mb-4 text-blue-600' />
                            <h4 className='text-2xl mb-4 font-semibold'> Lightning Fast </h4>
                            <p className='text-gray-500'>
                                Experience blazing-fast performance with our optimized infrastructure.
                            </p>
                        </div>

                        <div className="p-8 hover:shadow-xl transition duration-300 hover:-translate-y-1 border border-gray-200 rounded-xl">
                            <MdOutlineSecurity className='bg-blue-100 size-12 rounded-xl mb-4 text-blue-600' />
                            <h4 className='text-2xl mb-4 font-semibold'> Secure & Private </h4>
                            <p className='text-gray-500'>
                                Your data is protected with enterprise-grade security measures.
                            </p>
                        </div>

                        <div className="p-8 hover:shadow-xl transition duration-300 hover:-translate-y-1 border border-gray-200 rounded-xl">
                            <FiUsers className='bg-blue-100 size-12 rounded-xl mb-4 text-blue-600' />
                            <h4 className='text-2xl mb-4 font-semibold'> Team Collaboration </h4>
                            <p className='text-gray-500'>
                                Work together seamlessly with powerful collaboration tools.
                            </p>
                        </div>

                        <div className="p-8 hover:shadow-xl transition duration-300 hover:-translate-y-1 border border-gray-200 rounded-xl">
                            <LuRocket className='bg-blue-100 size-12 rounded-xl mb-4 text-blue-600' />
                            <h4 className='text-2xl mb-4 font-semibold'> Easy to Scale </h4>
                            <p className='text-gray-500'>
                                Grow your business without worrying about infrastructure.
                            </p>
                        </div>

                        <div className="p-8 hover:shadow-xl transition duration-300 hover:-translate-y-1 border border-gray-200 rounded-xl">
                            <CiGlobe className='bg-blue-100 size-12 rounded-xl mb-4 text-blue-600' />
                            <h4 className='text-2xl mb-4 font-semibold'> Global Reach </h4>
                            <p className='text-gray-500'>
                                Serve your customers from anywhere in the world with our CDN.
                            </p>
                        </div>

                        <div className="p-8 hover:shadow-xl transition duration-300 hover:-translate-y-1 border border-gray-200 rounded-xl">
                            <FaRegStar className='bg-blue-100 size-12 rounded-xl mb-4 text-blue-600' />
                            <h4 className='text-2xl mb-4 font-semibold'> Premium Support </h4>
                            <p className='text-gray-500'>
                                Get help when you need it with 24/7 customer support.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            <section className='py-20 bg-gradient-to-br from-blue-600 to-purple-600'>
                <div className="container mx-auto px-4 grid grid-cols-2 lg:grid-cols-4 gap-8">
                    <div className="text-center">
                        <h3 className='text-5xl pb-3 text-white'>
                            99.9%
                        </h3>
                        <p className='text-blue-100'> Uptime </p>
                    </div>

                    <div className="text-center">
                        <h3 className='text-5xl pb-3 text-white'>
                            10K+
                        </h3>
                        <p className='text-blue-100'> Active Users </p>
                    </div>

                    <div className="text-center">
                        <h3 className='text-5xl pb-3 text-white'>
                            50M+
                        </h3>
                        <p className='text-blue-100'> Requests/Month </p>
                    </div>

                    <div className="text-center">
                        <h3 className='text-5xl pb-3 text-white'>
                            24/7
                        </h3>
                        <p className='text-blue-100'> Support </p>
                    </div>
                </div>
            </section>

            <section className='bg-gray-50 py-24'>
                <div className="container mx-auto px-4">
                    <div className="text-center mb-16">
                        <h2 className='text-4xl lg:text-5xl font-semibold mb-4'>
                            Loved by <span className='text-blue-600'> Thousands </span>
                        </h2>
                        <p className='text-xl text-gray-600 max-w-2xl mx-auto'>
                            See what our customers have to say about their experience.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        <div className="p-8 hover:shadow-xl transition duration-300 hover:-translate-y-1 border border-gray-200 rounded-xl">
                            <img src="https://st.depositphotos.com/2501025/2829/i/450/depositphotos_28291303-stock-photo-5-stars.jpg" alt="" className='w-30 mb-2' />
                            <p className='mb-12'>
                                This platform has completely transformed how we work. The speed and reliability are unmatched.
                            </p>
                            <p> Sara Johnson </p>
                            <p className='text-gray-500'> CEO at TechStart </p>
                        </div>

                        <div className="p-8 hover:shadow-xl transition duration-300 hover:-translate-y-1 border border-gray-200 rounded-xl">
                            <img src="https://st.depositphotos.com/2501025/2829/i/450/depositphotos_28291303-stock-photo-5-stars.jpg" alt="" className='w-30 mb-2' />
                            <p className='mb-12'>
                                Best decision we made this year. Our team productivity has increased by 40% since we started using it.
                            </p>
                            <p> Michael Chen </p>
                            <p className='text-gray-500'> Product Manager </p>
                        </div>

                        <div className="p-8 hover:shadow-xl transition duration-300 hover:-translate-y-1 border border-gray-200 rounded-xl">
                            <img src="https://st.depositphotos.com/2501025/2829/i/450/depositphotos_28291303-stock-photo-5-stars.jpg" alt="" className='w-30 mb-2' />
                            <p className='mb-12'>
                                The customer support is incredible. They truly care about helping us succeed.
                            </p>
                            <p> Emily Rodriguez </p>
                            <p className='text-gray-500'> Founder at DesignLab </p>
                        </div>
                    </div>
                </div>
            </section>

            <section className='py-24 bg-white'>
                <div className="container mx-auto px-4">
                    <div className="relative rounded-3xl overflow-hidden">
                        <div className="absolute inset-0">
                            <img src="https://images.unsplash.com/photo-1644088379091-d574269d422f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWNobm9sb2d5JTIwYWJzdHJhY3R8ZW58MXx8fHwxNzY3NTU0NTQ4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral" alt="Technology background" className='w-full h-full object-cover' />
                        </div>
                        <div className="relative px-8 py-20 md:px-16 md:py-28 text-center text-white">
                            <h2 className='text-4xl lg:text-6xl mb-6 font-semibold'>
                                Ready to Get Started?
                            </h2>
                            <p className='text-xl mb-8 max-w-2xl mx-auto text-blue-100'>
                                Join thousands of users who are already building amazing things. Start your free trial today, no credit card required.
                            </p>
                            <div className="flex flex-wrap gap-4 justify-center">
                                <button size="lg" className='text-blue-600 hover:bg-gray-100 bg-white flex items-center rounded-lg p-2'>
                                    Start Free Trial <FaLongArrowAltRight className='ml-2 size-5' />
                                </button>
                                <button size="lg" variant="outline" className='border-white text-white bg-white hover:bg-white/10 rounded-lg p-2'>
                                    Contact Sales
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

        </>
    )
}
