'use client';

import React from 'react'
import courseData from '../data/music_courses.json'
import Link from 'next/link'
import { BackgroundGradient } from './ui/background-gradient'

interface Course {
  id: number,
  title: string,
  slug: string,
  description: string,
  price: number,
  instructor: string,
  isFeatured: boolean,
}

export default function FeaturedCourses() {
  const featuredCourses = courseData.courses.filter((course: Course) => course.isFeatured)

  return (
    <div className='px-4 sm:px-6 lg:px-8 py-12 bg-gray-900'>
      <div>
        <div className="text-center">
          <h2 className='mt-2 text-lg text-gray-400'>Featured courses</h2>
          <p className='text-3xl font-bold text-white'>Learn with the best</p>
        </div>
      </div>
      <div className='mt-10'>
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 justify-center'>
          {featuredCourses.map((course: Course) => (
            <div key={course.id} className="flex justify-center">
              <BackgroundGradient className='flex flex-col  dark:bg-zinc-900 rounded-2xl w-full max-w-sm transition-transform duration-300 overflow-hidden'> 
                <div className='p-4 sm:p-6 flex flex-col items-center text-center flex-grow'>
                  <p>{course.title}</p>
                  <p>{course.description}</p>
                  <Link href={`/courses/${course.slug}`} className='mt-4 inline-block px-4 py-2 border border-transparent text-base font-medium rounded-md text-black bg-white hover:bg-gray-500'>
                    Learn More
                  </Link>
                </div>
              </BackgroundGradient>
            </div>
          ))}
        </div>
      </div>
      <div className='mt-20 text-center'>
        <Link href={"/courses"} className='inline-block px-6 py-3 border border-transparent text-base font-medium rounded-md text-black bg-white hover:bg-gray-500'>
          View All Courses
        </Link>
      </div>
    </div>
  )
}
