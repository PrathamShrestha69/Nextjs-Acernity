import React from 'react'
import { InfiniteMovingCards } from "./ui/infinite-moving-cards";
import { cn } from "@/lib/utils";

function TestimonialCards() {
  return (
     <div className='h-[40rem] rounded-md flex flex-col antialiased dark:bg-black dark:bg-grid-white/[0.2] items-center justify-center relative overflow-hidden'>
    
     <div className="relative flex h-[50rem] w-full items-center justify-center bg-white dark:bg-black">
        
      <div
        className={cn(
          "absolute inset-0",
          "[background-size:40px_40px]",
          "[background-image:linear-gradient(to_right,#e4e4e7_1px,transparent_1px),linear-gradient(to_bottom,#e4e4e7_1px,transparent_1px)]",
          "dark:[background-image:linear-gradient(to_right,#262626_1px,transparent_1px),linear-gradient(to_bottom,#262626_1px,transparent_1px)]",
        )}
      />
   
      
      <div>
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-white [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)] dark:bg-black"></div>
      <p className="relative z-20 bg-gradient-to-b from-neutral-200 to-neutral-500 bg-clip-text py-8 text-4xl font-bold text-transparent sm:text-7xl">
        Hear out what our users have to say!
      </p>
   
      <InfiniteMovingCards
        items={[
          {
            quote: "This is a fantastic product!",
            name: "John Doe",
            title: "CEO, Company A",
          },
          {
            quote: "I love using this service.",
            name: "Jane Smith",
            title: "CTO, Company B",
          },
          {
            quote: "Highly recommend to everyone.",
            name: "Alice Johnson",
            title: "CMO, Company C",
          },
        ]}
      />
      </div>
    </div>
    </div>
    
  )
}

export default TestimonialCards