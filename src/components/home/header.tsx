/* eslint-disable */

"use client";

import { useState, useEffect } from "react";
import { motion, useAnimate } from "framer-motion";
import { BlurImage } from "@/components/blur-image";
import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";
import Link from "next/link";

import Logo from "@/images/Slogo.png";

const TEXTS = [
  {
    text: "Dedicated",
    className:
      "bg-clip-text text-center text-transparent bg-gradient-to-r from-[#ff1835] to-[#ffc900]"
  },
  {
    text: "Innovative",
    className:
      "bg-clip-text text-center text-transparent bg-gradient-to-r from-[#0077ff] to-[#00e7df]"
  },
  {
    text: "Skilled",
    className:
      "bg-clip-text text-center text-transparent bg-gradient-to-r from-[#7f00de] to-[#ff007f]"
  },
  {
    text: "Dedicated",
    className:
      "bg-clip-text text-center text-transparent bg-gradient-to-r from-[#ff1835] to-[#ffc900]"
  }
];

type HeaderProps = {
  profileImage?: string;
};

const Header = ({ profileImage }: HeaderProps) => {
  const [scope, animate] = useAnimate();
  const [animationReady, setAnimationReady] = useState(false);

  // Delay animation until after initial page load
  useEffect(() => {
    setAnimationReady(true);
  }, []);

  useEffect(() => {
    // Start the animation only after the component is loaded
    if (animationReady) {
      void animate(
        [
          [scope.current, { y: "0%" }, { duration: 0 }],
          [scope.current, { y: "-25%" }, { duration: 0.3, at: "+1.3" }],
          [scope.current, { y: "-50%" }, { duration: 0.3, at: "+1.3" }],
          [scope.current, { y: "-75%" }, { duration: 0.3, at: "+1.3" }]
        ],
        { repeat: Number.POSITIVE_INFINITY }
      );
    }
  }, [animate, scope, animationReady]);

  const resumeUrl = "/Saikrishna_Mekala_Resume.pdf";

  return (
    <div className="relative my-16 space-y-6">
      <div className="flex flex-col-reverse md:flex-row justify-between items-center gap-12">
        <motion.div
          className="flex flex-col gap-6 md:w-3/5"
          initial={{
            y: 40,
            opacity: 0
          }}
          animate={{
            y: 0,
            opacity: 1
          }}
          transition={{
            duration: 0.5
          }}
        >
          <div className="space-y-4">
            <h1 className="font-title bg-gradient-to-b from-black via-black/90 to-black/70 to-90% bg-clip-text text-3xl font-bold leading-tight text-transparent sm:text-5xl sm:leading-[1.2] dark:from-white dark:via-white/90 dark:to-white/70">
              I'm Saikrishna Mekala, a{" "}
              <div className="inline-grid h-10 overflow-hidden sm:h-14 w-[150px] sm:w-[250px]">
                <div ref={scope}>
                  {TEXTS.map(({ text, className }, i) => (
                    <div className={className} key={i}>
                      {text}
                    </div>
                  ))}
                </div>
              </div>{" "}
              Full Stack Developer.
            </h1>
            <p className="text-muted-foreground text-lg max-w-lg leading-relaxed">
              Skilled Full Stack Developer with expertise in building high-performance, scalable web applications using React, Next.js, and TypeScript.
            </p>
          </div>

          <div className="flex flex-wrap gap-4 mt-2">
            <Button asChild className="rounded-full px-8" size="lg">
              <Link href="/projects">View My Work</Link>
            </Button>
            <Button asChild variant="outline" className="rounded-full px-8" size="lg">
              <a href={resumeUrl} download>
                <Download className="h-5 w-5 mr-2" />
                <span>Download Resume</span>
              </a>
            </Button>
          </div>
        </motion.div>

        {/* Logo - Spherical */}
        <motion.div
          className="relative size-64 sm:size-80 md:size-96"
          initial={{
            scale: 0.8,
            opacity: 0
          }}
          animate={{
            scale: 1,
            opacity: 1
          }}
          transition={{
            duration: 0.5,
            delay: 0.2
          }}
        >
          <div className="relative size-full rounded-full overflow-hidden border-8 border-background shadow-2xl transition-all duration-300">
            <BlurImage
              src={Logo}
              alt="Saikrishna's logo"
              fallbackText="S"
              size="full"
              className="object-cover"
              loading="lazy"
            />
          </div>
          {/* Decorative Background Glimmer */}
          <div className="absolute inset-x-0 -bottom-10 -z-10 h-1/2 bg-gradient-to-t from-purple-500/20 to-transparent blur-3xl" />
          <div className="absolute -inset-4 -z-20 bg-gradient-to-tr from-orange-500/10 via-transparent to-purple-500/10 blur-2xl rounded-full" />
        </motion.div>
      </div>
    </div>
  );
};

export default Header;
