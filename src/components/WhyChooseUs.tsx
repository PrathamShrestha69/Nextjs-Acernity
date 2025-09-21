'use client'
import React from 'react'
import { StickyScroll } from "./ui/sticky-scroll-reveal";

const musicSchoolContent = [
  {
    title: "Instrument Lessons",
    description:
      "One-on-one and group classes for piano, guitar, violin, drums, and more, tailored to all skill levels."
  },
  {
    title: "Vocal Training",
    description:
      "Professional voice coaching to develop pitch, tone, breathing technique, and stage presence."
  },
  {
    title: "Music Theory",
    description:
      "Comprehensive courses covering notation, harmony, composition, and ear-training fundamentals."
  },
  {
    title: "Recording & Production",
    description:
      "Hands-on sessions in a fully equipped studio to learn mixing, mastering, and digital audio production."
  },]
export default function WhyChooseUs() {
  return (
    <div className='w-full'>
      <StickyScroll content={musicSchoolContent} />
    </div>
  )
}
