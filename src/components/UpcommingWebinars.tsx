import Link from 'next/link'
import React from 'react'
import { HoverEffect } from "./ui/card-hover-effect";

function UpcommingWebinars() {
  return (
    <div className='p-12 bg-gray-950'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        <div className='text-center'>
          <h2 className='text-3xl font-bold text-white tracking-wide uppercase'>FEATURED WEBINARS</h2>
          <p className='mt-2 text-lg text-gray-400 '>Join our upcoming webinars to learn from industry experts.</p>
        </div>
        <div className='mt-10'>
          <HoverEffect
          items={[
            {
              title: "Webinar 1",
              description: "Description for Webinar 1",
              link: "/webinar-1",
            },
            {
              title: "Webinar 2",
              description: "Description for Webinar 2",
              link: "/webinar-2",
            },
            {
              title: "Webinar 3",
              description: "Description for Webinar 3",
              link: "/webinar-3",
            },
          ]}
        />
        </div>
        <div className='mt-10 text-center'>
          <Link href={"/"} className='inline-block bg-white text-gray-900 py-2 px-4 rounded-lg shadow-md hover:bg-gray-100'>
            View All Webinars
          </Link>
        </div>
      </div>
    </div>
  )
}

export default UpcommingWebinars
