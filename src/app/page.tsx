/* eslint-disable */

'use client'

import Header from "@/components/home/header"
import AboutMe from "@/components/home/about-me"
import HomeCTA from "@/components/home/home-cta"
import FeaturedProject from "@/components/home/featured-project"
import ProfileImage from "@/images/Saikrishna.jpeg"

export default function Home() {
  return (
    <div className="flex flex-col gap-14 py-16">
      <Header profileImage={ProfileImage.src} />
      <AboutMe />
      <FeaturedProject />
      <HomeCTA />
    </div>
  );
}
