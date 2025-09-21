import Link from 'next/link'
import React from 'react'
import { Button } from './ui/moving-border'
import { Spotlight } from './ui/Spotlight'

export default function HeroSection() {
  return (
    <div className='h-auto md:h-[40rem] w-full rounded-md flex flex-col items-center justify-center relative  overflow-hidden mx-auto py-10 md:oy-0'>
      <div className='p-4 relative z-10 w-full text-center'>
        <Spotlight
          className="-top-60 left-0 md:-top-20 md:left-60"
          fill="white"
        />
        <h1 className="mt-20 md:mt-0 text-4xl md:text-7xl
font-bold bg-clip-text text-transparent
bg-gradient-to-b from-neutral-50 to-neutral-400">Master the art of Music</h1>
        <p className='mt-4 font-normal text-base md:text-lg text-neutral-300 max-w-lg mx-auto'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Laboriosam sit, labore voluptatem neque sint quos. Dolorum ab ea, voluptatem vel dolores harum? Voluptatem beatae maiores necessitatibus earum nobis possimus praesentium!</p>
        <div className='mt-6'>
          <Link href={"/courses"}>
            <Button text={"Explore More"}>
              Explore More
            </Button>
          </Link>
        </div>
      </div>

    </div>
  )
}
