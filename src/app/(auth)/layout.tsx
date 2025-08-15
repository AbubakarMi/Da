'use client';

import React from 'react';
import Image from 'next/image';

const AnimatedLogo = () => {
  const letters = 'DayRic'.split('');
  return (
    <h1 className="text-4xl font-headline font-bold group">
      {letters.map((letter, index) => (
        <span
          key={index}
          className="inline-block text-primary transition-transform duration-300 ease-in-out group-hover:scale-110 group-hover:-translate-y-2"
          style={{ transitionDelay: `${index * 50}ms` }}
        >
          {letter}
        </span>
      ))}
    </h1>
  );
};


export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="w-full min-h-screen grid grid-cols-1 lg:grid-cols-2">
      <div className="flex flex-col items-center justify-center p-4 sm:p-8">
         <div className="w-full max-w-md">
            <div className="flex items-center gap-3 mb-8">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" className="h-10 w-10 text-primary">
                <rect width="256" height="256" fill="none"></rect>
                <path d="M128,24a104,104,0,1,0,104,104A104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm64-88a64,64,0,1,1-64-64A64.07,64.07,0,0,1,192,128Z" fill="currentColor"></path>
              </svg>
              <AnimatedLogo />
            </div>
            {children}
            <p className="text-xs text-muted-foreground text-center mt-8">
              Powered By{' '}
              <a
                href="https://nubentagroup.com"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-primary/80 hover:text-primary transition-colors"
              >
                Nubenta Technology
              </a>
            </p>
         </div>
      </div>
      <div className="hidden lg:flex flex-col items-center justify-center bg-muted p-8">
         <div className="w-full max-w-md aspect-square relative">
          <Image 
            src="https://placehold.co/600x600.png"
            alt="Productivity illustration"
            fill
            className="object-cover rounded-2xl shadow-xl"
            data-ai-hint="productivity abstract"
          />
         </div>
          <div className="mt-8 text-center max-w-md">
            <h2 className="text-3xl font-headline font-bold text-foreground">Master Your Day</h2>
            <p className="text-muted-foreground mt-2">The ultimate platform for focus, scheduling, and achieving your goals. Unlock your potential with DayRic.</p>
          </div>
      </div>
    </div>
  );
}
