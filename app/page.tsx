'use client';

import { useEffect, useRef, useState } from 'react';

export default function Home() {
  const [scrollY, setScrollY] = useState(0);
  const [typedText, setTypedText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isVideoOpen, setIsVideoOpen] = useState(false);
  const [videoPlaybackError, setVideoPlaybackError] = useState(false);
  const [isBrandRevealVisible, setIsBrandRevealVisible] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const exploreButtonRef = useRef<HTMLButtonElement>(null);
  const brandRevealRef = useRef<HTMLElement>(null);
  const fullText = "Life after tech...";

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !isTyping) {
            setIsTyping(true);
            let currentIndex = 0;
            const typingInterval = setInterval(() => {
              if (currentIndex < fullText.length) {
                setTypedText(fullText.substring(0, currentIndex + 1));
                currentIndex++;
              } else {
                clearInterval(typingInterval);
                setIsTyping(false);
              }
            }, 100);
          }
        });
      },
      { threshold: 0.6 }
    );

    const targetElement = document.getElementById('typing-section');
    if (targetElement) {
      observer.observe(targetElement);
    }

    return () => observer.disconnect();
  }, [isTyping]);

  useEffect(() => {
    const section = brandRevealRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsBrandRevealVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.4 }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVideoOpen) return;

    const previousOverflow = document.body.style.overflow;
    const previousFocus = document.activeElement as HTMLElement | null;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsVideoOpen(false);
      }
    };

    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
      if (videoRef.current) {
        videoRef.current.pause();
        videoRef.current.currentTime = 0;
      }
      (exploreButtonRef.current ?? previousFocus)?.focus();
    };
  }, [isVideoOpen]);

  const openJourneyVideo = () => {
    setVideoPlaybackError(false);
    setIsVideoOpen(true);

    const video = videoRef.current;
    if (video) {
      video.currentTime = 0;
      void video.play().catch(() => setVideoPlaybackError(true));
    }
  };

  const retryVideoPlayback = () => {
    const video = videoRef.current;
    if (video) {
      void video.play().then(() => setVideoPlaybackError(false)).catch(() => setVideoPlaybackError(true));
    }
  };

  const codeSnippets = [
    "const parallax = (element, speed) => {",
    "  const scrolled = window.pageYOffset;",
    "  const rate = scrolled * -speed;",
    "  element.style.transform = `translateY(${rate}px)`;",
    "};",
    "",
    "function createMatrix() {",
    "  const canvas = document.createElement('canvas');",
    "  const ctx = canvas.getContext('2d');",
    "  return ctx;",
    "}",
    "",
    "class TechTakeover {",
    "  constructor() {",
    "    this.initialize();",
    "  }",
    "",
    "  initialize() {",
    "    this.setupParallax();",
    "    this.bindEvents();",
    "  }",
    "}",
    "",
    "const animations = {",
    "  fadeIn: 'opacity 0.8s ease-in-out',",
    "  slideUp: 'transform 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94)',",
    "  parallax: 'transform 0.1s linear'",
    "};",
    "",
    "document.addEventListener('DOMContentLoaded', () => {",
    "  new TechTakeover();",
    "});",
    "",
    "const techStack = ['React', 'Next.js', 'TypeScript', 'Tailwind CSS'];",
    "",
    "export default function ParallaxComponent() {",
    "  return <div className='parallax-container'>",
    "    <h1>Welcome to TechTakeovers</h1>",
    "  </div>;",
    "}",
    "",
    "const smoothScroll = (target) => {",
    "  target.scrollIntoView({",
    "    behavior: 'smooth',",
    "    block: 'center'",
    "  });",
    "};",
    "",
    "function generateParticles(count) {",
    "  const particles = [];",
    "  for (let i = 0; i < count; i++) {",
    "    particles.push({",
    "      x: Math.random() * window.innerWidth,",
    "      y: Math.random() * window.innerHeight,",
    "      speed: Math.random() * 2 + 1",
    "    });",
    "  }",
    "  return particles;",
    "}"
  ];

  return (
    <div className="relative bg-black text-white overflow-hidden" style={{ height: '400vh' }}>
      {/* Animated Background Code Snippets - Now covers full scroll area */}
      <div className="fixed inset-0 pointer-events-none">
        {codeSnippets.map((line, index) => (
          <div
            key={index}
            className="absolute font-mono text-pink-400/30 text-sm whitespace-nowrap"
            style={{
              left: `${(index * 180) % (typeof window !== 'undefined' ? window.innerWidth : 1200)}px`,
              top: `${(index * 50) % (typeof window !== 'undefined' ? window.innerHeight * 4 : 3000)}px`,
              transform: `translateY(${scrollY * (0.1 + (index % 3) * 0.05)}px)`,
              transition: 'transform 0.1s linear'
            }}
          >
            {line}
          </div>
        ))}
      </div>

      {/* Additional code snippets for continuous background */}
      <div className="fixed inset-0 pointer-events-none">
        {codeSnippets.map((line, index) => (
          <div
            key={`second-${index}`}
            className="absolute font-mono text-purple-400/20 text-xs whitespace-nowrap"
            style={{
              left: `${((index + 30) * 160) % (typeof window !== 'undefined' ? window.innerWidth : 1200)}px`,
              top: `${((index + 30) * 60) % (typeof window !== 'undefined' ? window.innerHeight * 4 : 3000)}px`,
              transform: `translateY(${scrollY * (0.15 + (index % 4) * 0.03)}px)`,
              transition: 'transform 0.1s linear'
            }}
          >
            {line}
          </div>
        ))}
      </div>

      {/* Main Content */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4">
        {/* Central Logo/Text */}
        <div
          className="text-center mb-8"
          style={{
            transform: `translateY(${scrollY * -0.3}px)`,
            transition: 'transform 0.1s linear'
          }}
        >
          <h1 className="text-6xl md:text-8xl font-bold bg-gradient-to-r from-pink-400 via-purple-500 to-pink-600 bg-clip-text text-transparent mb-4 font-pacifico">
            techtakeovers
          </h1>
          <div className="h-1 w-32 bg-gradient-to-r from-pink-400 to-purple-500 mx-auto rounded-full"></div>
        </div>

        {/* Subtitle */}
        <div
          className="text-center max-w-2xl"
          style={{
            transform: `translateY(${scrollY * -0.2}px)`,
            transition: 'transform 0.1s linear'
          }}
        >
          <p className="text-xl md:text-2xl text-gray-300 mb-8 leading-relaxed">
            Bringing together hackers, designers, and builders
          </p>
        </div>

        {/* CTA Button */}
        <div
          className="text-center"
          style={{
            transform: `translateY(${scrollY * -0.1}px)`,
            transition: 'transform 0.1s linear'
          }}
        >
          <a
            href="https://www.instagram.com/tech.takeovers/"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-gradient-to-r from-pink-400 to-purple-500 text-white px-8 py-4 rounded-full font-bold text-lg hover:from-pink-500 hover:to-purple-600 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl whitespace-nowrap cursor-pointer inline-block"
          >
            Start Your Journey
          </a>
        </div>
      </div>

      {/* Parallax Sections */}
      <div className="relative z-10">
        <section
          ref={brandRevealRef}
          aria-label="Tech Takeovers logo reveal"
          className="relative flex min-h-[72vh] items-center justify-center overflow-hidden px-6"
        >
          <div className="relative w-[82vw] max-w-3xl [perspective:1200px]">
            <img
              src="/horizontal-tto-inversed.svg"
              alt="Tech Takeovers"
              className="relative z-10 block w-full object-contain transition-[opacity,transform] duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none"
              style={{
                opacity: isBrandRevealVisible ? 1 : 0,
                transform: isBrandRevealVisible
                  ? 'rotateY(0deg) scale(1)'
                  : 'rotateY(-78deg) scale(0.9)',
                filter: 'drop-shadow(0 0 2px rgba(239,248,255,0.92)) drop-shadow(0 0 18px rgba(236,72,153,0.42))',
                backfaceVisibility: 'hidden',
              }}
            />
            <div
              aria-hidden="true"
              className={`brand-scan pointer-events-none absolute inset-y-0 -left-1/4 z-20 w-1/4 skew-x-[-18deg] bg-gradient-to-r from-transparent via-white/75 to-transparent blur-sm ${
                isBrandRevealVisible ? 'brand-scan-active' : 'opacity-0'
              }`}
            />
          </div>
        </section>

        {/* Section 2
        <div className="min-h-screen flex items-center justify-center relative">
          <div
            className="absolute inset-0 bg-gradient-to-l from-purple-500/5 to-pink-500/5"
            style={{
              transform: `translateY(${scrollY * 0.2}px)`,
              transition: 'transform 0.1s linear'
            }}
          ></div>
          <div className="text-center max-w-4xl px-4 relative z-10">
            <h2 className="text-4xl md:text-6xl font-bold mb-8 bg-gradient-to-r from-purple-500 to-pink-400 bg-clip-text text-transparent">
              Future-Ready Solutions
            </h2>
            <p className="text-xl text-gray-300 leading-relaxed">
              From AI-powered applications to immersive web experiences, we're building the technology that will shape tomorrow.
            </p>
          </div>
        </div> */}

        {/* Section 3 */}
        <div id="typing-section" className="min-h-screen flex items-center justify-center relative">
          <div
            className="absolute inset-0 bg-gradient-to-r from-pink-500/5 to-purple-400/5"
            style={{
              transform: `translateY(${scrollY * 0.1}px)`,
              transition: 'transform 0.1s linear'
            }}
          ></div>
          <div className="text-center max-w-4xl px-4 relative z-10">
            <h2 className="text-4xl md:text-6xl font-bold mb-8 bg-gradient-to-r from-pink-400 to-purple-500 bg-clip-text text-transparent">
              More Than A Stack
            </h2>
            <p className="text-xl text-gray-300 leading-relaxed mb-8 font-mono">
              {typedText}
              {isTyping && (
                <span className="animate-pulse border-r-2 border-pink-400 ml-1"></span>
              )}
            </p>
            <button
              ref={exploreButtonRef}
              type="button"
              onClick={openJourneyVideo}
              className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-8 py-4 rounded-full font-bold text-lg hover:from-purple-600 hover:to-pink-600 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl whitespace-nowrap cursor-pointer"
            >
              Explore Our World
            </button>
          </div>
        </div>
      </div>

      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="journey-video-title"
        aria-hidden={!isVideoOpen}
        inert={!isVideoOpen}
        onClick={(event) => {
          if (event.target === event.currentTarget) setIsVideoOpen(false);
        }}
        className={`fixed inset-0 z-[100] flex min-h-dvh items-center justify-center overflow-y-auto bg-[#050208]/95 px-4 py-8 backdrop-blur-xl transition-[opacity,visibility] duration-500 ease-out motion-reduce:transition-none ${
          isVideoOpen ? 'visible opacity-100' : 'invisible pointer-events-none opacity-0'
        }`}
      >
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(236,72,153,0.16),transparent_58%)]" />
        <div
          className={`relative z-10 w-full max-w-6xl transition-[transform,opacity] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none ${
            isVideoOpen ? 'translate-y-0 scale-100 opacity-100' : 'translate-y-6 scale-[0.96] opacity-0'
          }`}
        >
          <div className="mb-4 flex items-center justify-between gap-4">
            <div>
              <p className="mb-1 font-mono text-xs uppercase tracking-[0.28em] text-pink-300/80">Tech Takeovers / 01</p>
              <h2 id="journey-video-title" className="text-xl font-semibold text-white sm:text-2xl">Your journey starts here</h2>
            </div>
            <button
              ref={closeButtonRef}
              type="button"
              onClick={() => setIsVideoOpen(false)}
              aria-label="Close video"
              tabIndex={isVideoOpen ? 0 : -1}
              className="group relative grid size-11 shrink-0 place-items-center rounded-full border border-white/20 bg-white/5 transition hover:border-pink-300/70 hover:bg-pink-300/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-pink-300"
            >
              <span className="absolute h-px w-4 rotate-45 bg-white transition group-hover:bg-pink-200" />
              <span className="absolute h-px w-4 -rotate-45 bg-white transition group-hover:bg-pink-200" />
            </button>
          </div>

          <div className="relative overflow-hidden rounded-lg border border-white/15 bg-black shadow-[0_0_80px_rgba(217,70,239,0.18)]">
            <video
              ref={videoRef}
              src="/tto-video.mp4"
              controls
              playsInline
              preload="none"
              aria-label="Tech Takeovers journey video"
              tabIndex={isVideoOpen ? 0 : -1}
              className="block max-h-[76dvh] w-full object-contain"
            />
            {videoPlaybackError && (
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-black/75 p-6 text-center">
                <p className="text-white">Playback did not start. Press play to try again.</p>
                <button
                  type="button"
                  onClick={retryVideoPlayback}
                  className="rounded-full border border-pink-300/60 bg-pink-400/15 px-5 py-3 font-semibold text-white transition hover:bg-pink-400/25 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-pink-300"
                >
                  Play video
                </button>
              </div>
            )}
          </div>
          <p className="mt-3 text-center font-mono text-xs text-white/45">Press Esc to close</p>
        </div>
      </div>

      {/* Minimalistic floating particles */}
      <div className="fixed inset-0 pointer-events-none">
        {[...Array(12)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-pink-400/40 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `float ${4 + Math.random() * 3}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 2}s`,
              transform: `translateY(${scrollY * (0.02 + Math.random() * 0.02)}px)`,
              transition: 'transform 0.1s linear'
            }}
          />
        ))}
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-15px); }
        }

        @keyframes brand-scan {
          0% { transform: translateX(0) skewX(-18deg); opacity: 0; }
          18% { opacity: 0.85; }
          100% { transform: translateX(560%) skewX(-18deg); opacity: 0; }
        }

        .brand-scan-active {
          animation: brand-scan 1.2s 0.25s ease-out both;
        }

        @media (prefers-reduced-motion: reduce) {
          .brand-scan-active { display: none; }
        }
      `}</style>
    </div>
  );
}
