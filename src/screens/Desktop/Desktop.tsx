import React, { useState, useEffect } from "react";
import { Menu, X, ArrowRight, Play, Linkedin, Twitter, Mail, Youtube, Star, Eye, ThumbsUp, Video } from "lucide-react";
import { Button } from "../../components/ui/button";

export const Desktop = (): JSX.Element => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // ─── EMAIL CONFIGURATION ────────────────────────────────────────────────────
  // TODO: Replace with your actual business email if different
  const EMAIL = "studiodeverse@gmail.com";

  const mailto = {
    startProject: `mailto:${EMAIL}?subject=Project%20Inquiry%20%E2%80%94%20DeVerse%20Studios&body=Hi%20DeVerse%20Studios%2C%0A%0AMy%20name%20is%20%5BYour%20Name%5D%20and%20I%20found%20you%20through%20your%20website.%0A%0AHere%27s%20what%20I%27m%20looking%20for%3A%0A-%20Channel%20%2F%20Brand%20Name%3A%20%0A-%20Service%20Needed%3A%20%0A-%20Content%20Type%3A%20%0A-%20Approximate%20Budget%3A%20%0A-%20Timeline%3A%20%0A%0ALooking%20forward%20to%20hearing%20from%20you!`,
    scheduleCall: `mailto:${EMAIL}?subject=Call%20Request%20%E2%80%94%20DeVerse%20Studios&body=Hi%20DeVerse%20Studios%2C%0A%0AMy%20name%20is%20%5BYour%20Name%5D%20and%20I%27d%20love%20to%20schedule%20a%20call.%0A%0A-%20Best%20time%20to%20reach%20me%3A%20%0A-%20Time%20zone%3A%20%0A-%20What%20I%27d%20like%20to%20discuss%3A%20%0A%0ALooking%20forward%20to%20connecting!`,
    service: (name: string) =>
      `mailto:${EMAIL}?subject=Service%20Inquiry%3A%20${encodeURIComponent(name)}%20%E2%80%94%20DeVerse%20Studios&body=Hi%20DeVerse%20Studios%2C%0A%0AI%27m%20interested%20in%20your%20${encodeURIComponent(name)}%20service.%0A%0A-%20My%20Name%3A%20%0A-%20Channel%20%2F%20Brand%3A%20%0A-%20Details%3A%20%0A%0ALooking%20forward%20to%20hearing%20from%20you!`,
  };

  // ─── DATA ────────────────────────────────────────────────────────────────────

  const services = [
    {
      title: "Video Editing",
      description: "Long-form YouTube videos, Shorts, Reels, and talking-head content — edited with precision in DaVinci Resolve, Premiere Pro, and After Effects.",
    },
    {
      title: "Thumbnail Design",
      description: "Eye-catching, click-worthy thumbnails designed to maximize CTR and complement your channel's visual identity.",
    },
    {
      title: "Channel Management",
      description: "End-to-end YouTube channel strategy, upload scheduling, SEO optimization, and audience growth management.",
    },
    {
      title: "Creative Direction",
      description: "Art direction, visual storytelling, and creative campaign development that elevates your brand across every platform.",
    },
    {
      title: "YouTube Strategy",
      description: "Data-driven content strategy, niche positioning, and growth planning to take your channel to the next level.",
    },
    {
      title: "Scriptwriting",
      description: "Compelling, audience-focused scripts crafted to improve retention, drive engagement, and reinforce your message.",
    },
  ];

  const projects = [
    {
      title: "How Apple Brainwashed The World…",
      category: "Thumbnail Designer",
      description: "High-impact thumbnail design for a viral tech commentary video.",
      stats: "11.81K views · 481 Likes",
      // TODO: Replace with actual video thumbnail — place in public/images/ and update src
      image: "https://images.pexels.com/photos/1841841/pexels-photo-1841841.jpeg?auto=compress&cs=tinysrgb&w=800",
    },
    {
      title: "CROCS The UGLY Shoe That's Making BILLIONS",
      category: "Thumbnail Designer",
      description: "Bold thumbnail design for a business storytelling channel.",
      stats: "2.4K views · 63 Likes",
      // TODO: Replace with actual video thumbnail — place in public/images/ and update src
      image: "https://images.pexels.com/photos/1598505/pexels-photo-1598505.jpeg?auto=compress&cs=tinysrgb&w=800",
    },
    {
      title: "How To Create VIRAL AI Generated Story Videos",
      category: "Video Editor · Creative Director · Thumbnail Designer",
      description: "Full production — editing, creative direction, and thumbnail for a tutorial video.",
      stats: "6.61K views · 334 Likes",
      // TODO: Replace with actual video thumbnail — place in public/images/ and update src
      image: "https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=800",
    },
    {
      title: "How to Make $3M/Year While Keeping 80% of the Profit",
      category: "Thumbnail Designer",
      description: "Thumbnail design for a high-performing business finance video.",
      stats: "54.61K views · 1.89K Likes",
      // TODO: Replace with actual video thumbnail — place in public/images/ and update src
      image: "https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg?auto=compress&cs=tinysrgb&w=800",
    },
    {
      title: "4 Years Without My Daughter — Ancestral Karma",
      category: "Video Editor",
      description: "Emotionally sensitive long-form edit for a personal development podcast channel.",
      stats: "5.27K views · 67 Likes",
      // TODO: Replace with actual video thumbnail — place in public/images/ and update src
      image: "https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=800",
    },
    {
      title: "My Honest Advice to My Teenage Self!",
      category: "Video Editor",
      description: "Verified client video edit — talking-head format with polished pacing and cuts.",
      stats: "425 views · 46 Likes",
      // TODO: Replace with actual video thumbnail — place in public/images/ and update src
      image: "https://images.pexels.com/photos/3184639/pexels-photo-3184639.jpeg?auto=compress&cs=tinysrgb&w=800",
    },
  ];

  const teamMembers = [
    {
      name: "Yuvraj Bhatia",
      role: "Founder & Creative Director",
      bio: "Founder at DeVerse Studios. I'm a Graphic Designer, VFX Artist, and 3D Generalist with 3+ years of hands-on freelancing experience, working with creators and brands to deliver high-impact visuals. My work spans graphic design, motion design, video editing, and UI/UX - focused on clean design, usability, and real-world outcomes.",
      // TODO: Replace with your actual photo — place in public/images/yuvraj.jpg and update src below
      image: "https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=800",
      linkedin: "https://www.linkedin.com/in/yuvraj-bhatia-20bb31239/",
      twitter: "#", // TODO: Add your Twitter/X profile URL if available
      email: EMAIL,
    },
  ];

  const clientReviews = [
    {
      name: "Honest Convo w/ Deergh Kataria",
      subscribers: "2.46K subscribers",
      review: "I created the Honest Convo Channel under a long-term deal with DeVerse Studios. I decided to become a permanent business partner with DeVerse Studios as it has been an enormous success for me and my personal brand.",
      // TODO: Add client avatar — place in public/images/honest-convo.jpg
      image: "/images/honest-convo.jpg",
    },
    {
      name: "Deergh Kataria",
      subscribers: "1.27K subscribers",
      review: "DeVerse Studios has done an exceptionally good job in editing my YouTube videos as per my requirements. They were fast when it comes to response and always provided precise results. Their impressive editing has convinced me to stay in a permanent contract with them.",
      // TODO: Add client avatar — place in public/images/deergh-kataria.jpg
      image: "/images/deergh-kataria.jpg",
    },
    {
      name: "The UnCut Theory",
      subscribers: "129 subscribers",
      review: "We had very specific demand for how we wanted our content to look and DeVerse Studios has done an excellent job of delivering just that. Couldn't recommend enough.",
      // TODO: Add client avatar — place in public/images/uncut-theory.jpg
      image: "/images/uncut-theory.jpg",
    },
  ];

  const stats = [
    { value: "539", label: "Videos Produced", icon: <Video className="w-6 h-6" /> },
    { value: "1.2M", label: "Total Views", icon: <Eye className="w-6 h-6" /> },
    { value: "29.5K", label: "Total Likes", icon: <ThumbsUp className="w-6 h-6" /> },
    { value: "3+", label: "Verified Clients", icon: <Star className="w-6 h-6" /> },
  ];

  const brandLogos = [
    { name: "Honest Convo w/ Deergh Kataria", placeholder: "HC" },
    { name: "Deergh Kataria", placeholder: "DK" },
    { name: "The UnCut Theory", placeholder: "UT" },
    { name: "Pixel Gully", placeholder: "PG" },
    // TODO: Add more client logos here as you grow — { name: "Client Name", placeholder: "XX" }
  ];

  const skills = [
    "DaVinci Resolve", "Adobe Premiere Pro", "After Effects", "Final Cut Pro",
    "Adobe Photoshop", "Adobe Illustrator", "Canva", "CapCut",
    "3ds Max", "Autodesk Maya", "Unreal Engine", "Frame.io",
  ];

  const categories = ["Education", "Entertainment", "Gaming", "People & Blogs", "Science & Technology"];

  const styles = ["3D", "Faceless", "How-to", "Interview", "Motion Graphics", "Podcast", "Shorts/Reels", "Talking Head", "Tutorial", "Vlog"];

  return (
    <div className="bg-gradient-to-br from-gray-900 via-black to-gray-900 text-white min-h-screen">

      {/* ─── NAVIGATION ──────────────────────────────────────────────────────── */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrollY > 50
          ? "bg-gradient-to-r from-black/95 via-gray-900/95 to-black/95 backdrop-blur-md shadow-2xl border-b border-gray-800"
          : "bg-transparent"
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16 lg:h-20">

            {/* Logo — loaded from public/images/deverse.png */}
            <div className="flex items-center">
              <img
                src="/images/deverse.jpg"
                alt="DeVerse Studios"
                className="h-8 lg:h-10 w-auto object-contain"
              />
            </div>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-8">
              <a href="#work"     className="text-sm font-medium text-gray-300 hover:text-white transition-all duration-300">Work</a>
              <a href="#services" className="text-sm font-medium text-gray-300 hover:text-white transition-all duration-300">Services</a>
              <a href="#reviews"  className="text-sm font-medium text-gray-300 hover:text-white transition-all duration-300">Reviews</a>
              <a href="#team"     className="text-sm font-medium text-gray-300 hover:text-white transition-all duration-300">Team</a>
              <a href="#about"    className="text-sm font-medium text-gray-300 hover:text-white transition-all duration-300">About</a>
              {/* Contact → pre-filled project inquiry email */}
              <a href={mailto.startProject} className="text-sm font-medium text-red-400 hover:text-red-300 transition-all duration-300">
                Contact
              </a>
            </div>

            {/* Mobile menu button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden p-2 rounded-lg bg-gradient-to-r from-gray-800 to-gray-700 hover:from-gray-700 hover:to-gray-600 transition-all duration-300 border border-gray-600"
            >
              {isMenuOpen ? <X size={24} className="text-white" /> : <Menu size={24} className="text-white" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="lg:hidden bg-gradient-to-b from-black to-gray-900 border-t border-gray-800 shadow-2xl">
            <div className="px-4 py-4 space-y-4">
              <a href="#work"     onClick={() => setIsMenuOpen(false)} className="block text-lg font-medium text-gray-300 hover:text-white transition-all duration-300">Work</a>
              <a href="#services" onClick={() => setIsMenuOpen(false)} className="block text-lg font-medium text-gray-300 hover:text-white transition-all duration-300">Services</a>
              <a href="#reviews"  onClick={() => setIsMenuOpen(false)} className="block text-lg font-medium text-gray-300 hover:text-white transition-all duration-300">Reviews</a>
              <a href="#team"     onClick={() => setIsMenuOpen(false)} className="block text-lg font-medium text-gray-300 hover:text-white transition-all duration-300">Team</a>
              <a href="#about"    onClick={() => setIsMenuOpen(false)} className="block text-lg font-medium text-gray-300 hover:text-white transition-all duration-300">About</a>
              <a href={mailto.startProject} className="block text-lg font-medium text-red-400 hover:text-red-300 transition-all duration-300">Contact</a>
            </div>
          </div>
        )}
      </nav>

      {/* ─── HERO ─────────────────────────────────────────────────────────────── */}
      <section className="min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 pt-16 bg-gradient-to-br from-gray-900 via-black to-gray-900 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-tr from-red-900/10 via-transparent to-gray-700/20"></div>

        <div className="max-w-6xl mx-auto text-center relative z-10">
          <div className="mb-4">
            <span className="inline-block px-4 py-1.5 rounded-full border border-red-500/40 bg-red-500/10 text-red-400 text-sm font-medium tracking-wider uppercase mb-6">
              Content Production Studio
            </span>
          </div>

          <div className="mb-8">
            {/* Tagline changed to "For Creators, by Creators." — condensed to 2 lines */}
            <h1 className="text-4xl sm:text-6xl lg:text-8xl font-bold leading-tight tracking-tight mb-6">
              <span className="bg-gradient-to-r from-white via-gray-200 to-white bg-clip-text text-transparent">For Creators,</span>
              <br />
              <span className="italic font-light bg-gradient-to-r from-gray-400 via-gray-300 to-gray-400 bg-clip-text text-transparent">by Creators.</span>
            </h1>
            <p className="text-lg sm:text-xl lg:text-2xl bg-gradient-to-r from-gray-400 via-gray-300 to-gray-400 bg-clip-text text-transparent max-w-3xl mx-auto leading-relaxed">
              DeVerse Studios is a media production company dedicated to helping content creators and brands grow their audiences and reach their full potential.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            {/* View Our Work → scrolls to #work */}
            <a href="#work">
              <Button className="bg-gradient-to-r from-white via-gray-100 to-white text-black hover:from-gray-100 hover:via-white hover:to-gray-100 px-8 py-4 text-lg rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl">
                View Our Work
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </a>
            {/* Watch Showreel → opens YTJobs portfolio page
                TODO: Replace href with a direct YouTube showreel link once you have one */}
            <a href="https://ytjobs.co/talent/vitrine/139663" target="_blank" rel="noopener noreferrer">
              <Button variant="outline" className="border-2 border-gray-600 bg-gradient-to-r from-transparent to-gray-800/50 text-white hover:bg-gradient-to-r hover:from-white hover:to-gray-100 hover:text-black hover:border-white px-8 py-4 text-lg rounded-full transition-all duration-300 shadow-md hover:shadow-lg">
                <Play className="mr-2 w-5 h-5" />
                Watch Showreel
              </Button>
            </a>
          </div>
        </div>
      </section>

      {/* ─── STATS BAR ────────────────────────────────────────────────────────── */}
      <section className="py-12 bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 border-y border-gray-700">
        <div className="max-w-5xl mx-auto px-4 grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center group">
              <div className="flex justify-center mb-2 text-red-400 group-hover:scale-110 transition-transform duration-300">
                {stat.icon}
              </div>
              <div className="text-3xl lg:text-4xl font-bold bg-gradient-to-r from-white to-gray-200 bg-clip-text text-transparent mb-1">
                {stat.value}
              </div>
              <div className="text-sm text-gray-400 uppercase tracking-wider">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ─── BRAND TICKER ─────────────────────────────────────────────────────── */}
      <section className="py-16 lg:py-20 bg-gradient-to-b from-gray-900 via-gray-800 to-gray-800 relative overflow-hidden">
        <div className="relative z-10">
          <div className="text-center mb-12">
            <p className="text-sm sm:text-base bg-gradient-to-r from-gray-400 via-gray-300 to-gray-400 bg-clip-text text-transparent font-medium tracking-wider uppercase">
              Trusted by creators & brands
            </p>
          </div>

          <div className="relative">
            <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-gray-800 via-gray-800/60 to-transparent z-10"></div>
            <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-gray-800 via-gray-800/60 to-transparent z-10"></div>

            <div className="flex animate-scroll">
              {/* First set of logos */}
              <div className="flex items-center space-x-16 lg:space-x-24 min-w-max">
                {brandLogos.map((brand, index) => (
                  <div
                    key={`first-${index}`}
                    className="flex flex-col items-center justify-center w-28 h-28 lg:w-36 lg:h-36 bg-gradient-to-br from-gray-700 via-gray-600 to-gray-700 rounded-2xl border border-gray-500 hover:border-red-500/50 transition-all duration-300 group hover:scale-105 shadow-lg hover:shadow-xl px-2"
                  >
                    {/*
                      TODO: Replace letter placeholders with actual client logos.
                      Place logo images in public/images/ and swap the <span> below for:
                      <img src="/images/client-logo.png" alt={brand.name} className="w-16 h-16 object-contain" />
                    */}
                    <span className="text-2xl lg:text-3xl font-bold bg-gradient-to-r from-white via-gray-200 to-white bg-clip-text text-transparent mb-1">
                      {brand.placeholder}
                    </span>
                    <span className="text-xs text-gray-400 text-center leading-tight group-hover:text-gray-300 transition-colors duration-300">
                      {brand.name}
                    </span>
                  </div>
                ))}
              </div>

              {/* Duplicate set for seamless infinite scroll loop */}
              <div className="flex items-center space-x-16 lg:space-x-24 min-w-max ml-16 lg:ml-24">
                {brandLogos.map((brand, index) => (
                  <div
                    key={`second-${index}`}
                    className="flex flex-col items-center justify-center w-28 h-28 lg:w-36 lg:h-36 bg-gradient-to-br from-gray-700 via-gray-600 to-gray-700 rounded-2xl border border-gray-500 hover:border-red-500/50 transition-all duration-300 group hover:scale-105 shadow-lg hover:shadow-xl px-2"
                  >
                    {/* TODO: Same as above — replace with actual client logo image once available */}
                    <span className="text-2xl lg:text-3xl font-bold bg-gradient-to-r from-white via-gray-200 to-white bg-clip-text text-transparent mb-1">
                      {brand.placeholder}
                    </span>
                    <span className="text-xs text-gray-400 text-center leading-tight group-hover:text-gray-300 transition-colors duration-300">
                      {brand.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── SERVICES ─────────────────────────────────────────────────────────── */}
      <section id="services" className="py-20 lg:py-32 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-gray-800 via-gray-900 to-gray-800 relative">
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-6xl font-bold mb-6 bg-gradient-to-r from-white via-gray-200 to-white bg-clip-text text-transparent">
              What we do
            </h2>
            <p className="text-lg sm:text-xl bg-gradient-to-r from-gray-400 via-gray-300 to-gray-400 bg-clip-text text-transparent max-w-3xl mx-auto">
              From raw footage to viral content — we handle every step of the video production process so you can focus on creating.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
            {services.map((service, index) => (
              // Each service card → pre-filled email for that specific service
              <a key={index} href={mailto.service(service.title)} className="group block">
                <div className="h-full p-8 bg-gradient-to-br from-gray-800 via-gray-900 to-gray-800 rounded-2xl hover:from-gray-700 hover:via-gray-800 hover:to-gray-700 hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-3 border border-gray-700 hover:border-red-500/30">
                  <div className="mb-6">
                    <div className="w-12 h-12 bg-gradient-to-r from-red-500/20 to-red-600/20 border border-red-500/30 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                      <div className="w-5 h-5 bg-gradient-to-r from-red-400 to-red-500 rounded-full"></div>
                    </div>
                    <h3 className="text-xl lg:text-2xl font-bold mb-3 bg-gradient-to-r from-white via-gray-200 to-white bg-clip-text text-transparent">{service.title}</h3>
                    <p className="bg-gradient-to-r from-gray-400 via-gray-300 to-gray-400 bg-clip-text text-transparent leading-relaxed">{service.description}</p>
                  </div>
                  <div className="flex items-center text-red-400 font-medium group-hover:translate-x-2 transition-transform duration-300 text-sm">
                    Get in touch
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ─── SELECTED WORK ────────────────────────────────────────────────────── */}
      <section id="work" className="py-20 lg:py-32 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-gray-800 via-gray-800 to-gray-900 relative">
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-6xl font-bold mb-6 bg-gradient-to-r from-white via-gray-200 to-white bg-clip-text text-transparent">
              Selected work
            </h2>
            <p className="text-lg sm:text-xl bg-gradient-to-r from-gray-400 via-gray-300 to-gray-400 bg-clip-text text-transparent max-w-3xl mx-auto">
              A showcase of videos we've edited, directed, and designed thumbnails for — across YouTube, Shorts, and Reels.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
            {projects.map((project, index) => (
              <div key={index} className="group cursor-pointer">
                <div className="relative overflow-hidden rounded-2xl mb-4 aspect-[4/3] border border-gray-700 shadow-lg hover:shadow-2xl transition-all duration-500 bg-gradient-to-br from-gray-800 to-gray-900">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-90 transition-opacity duration-300"></div>

                  {/* Stats badge */}
                  <div className="absolute top-3 left-3 px-2 py-1 bg-black/60 backdrop-blur-sm rounded-full text-xs text-gray-300 flex items-center gap-1">
                    <Eye className="w-3 h-3" />
                    {project.stats}
                  </div>

                  {/* Hover overlay */}
                  <div className="absolute inset-0 flex flex-col justify-end p-6 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-4 group-hover:translate-y-0">
                    <span className="inline-block px-3 py-1 bg-red-500/30 backdrop-blur-sm rounded-full text-xs font-medium text-red-300 mb-3 w-fit">
                      {project.category}
                    </span>
                    <h3 className="text-lg font-bold text-white mb-2 leading-tight">{project.title}</h3>
                    <p className="text-sm text-gray-300 leading-relaxed mb-3">{project.description}</p>
                    <div className="flex items-center text-red-400 font-medium text-sm">
                      View Project
                      <ArrowRight className="ml-2 w-4 h-4 transform group-hover:translate-x-1 transition-transform duration-300" />
                    </div>
                  </div>
                </div>

                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-base lg:text-lg font-bold mb-1 bg-gradient-to-r from-white via-gray-200 to-white bg-clip-text text-transparent leading-tight">{project.title}</h3>
                    <p className="text-sm text-red-400">{project.category}</p>
                  </div>
                  <ArrowRight className="w-5 h-5 transform group-hover:translate-x-2 group-hover:-translate-y-2 transition-transform duration-300 text-white mt-1 flex-shrink-0 ml-2" />
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-16">
            {/* View Full Portfolio → opens YTJobs portfolio page */}
            <a href="https://ytjobs.co/talent/vitrine/139663" target="_blank" rel="noopener noreferrer">
              <Button variant="outline" className="border-2 border-gray-600 bg-gradient-to-r from-transparent to-gray-800/50 text-white hover:bg-gradient-to-r hover:from-white hover:to-gray-100 hover:text-black hover:border-white px-8 py-4 text-lg rounded-full transition-all duration-300 shadow-md hover:shadow-lg">
                View Full Portfolio
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </a>
          </div>
        </div>
      </section>

      {/* ─── CLIENT REVIEWS ───────────────────────────────────────────────────── */}
      <section id="reviews" className="py-20 lg:py-32 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-gray-900 via-black to-gray-900 relative">
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-6xl font-bold mb-6 bg-gradient-to-r from-white via-gray-200 to-white bg-clip-text text-transparent">
              What clients say
            </h2>
            <p className="text-lg sm:text-xl bg-gradient-to-r from-gray-400 via-gray-300 to-gray-400 bg-clip-text text-transparent max-w-3xl mx-auto">
              3 verified clients. Long-term partnerships built on results.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {clientReviews.map((review, index) => (
              <div
                key={index}
                className="group p-8 bg-gradient-to-br from-gray-800 via-gray-900 to-gray-800 rounded-2xl border border-gray-700 hover:border-red-500/30 hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2"
              >
                <div className="flex items-center gap-1 mb-6">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-red-400 text-red-400" />
                  ))}
                </div>
                <p className="text-gray-300 leading-relaxed mb-6 italic">"{review.review}"</p>
                <div className="flex items-center gap-3 pt-4 border-t border-gray-700">
                  {/* TODO: Client avatar images — add to public/images/ as listed in clientReviews array above */}
                  <img
                    src={review.image}
                    alt={review.name}
                    className="w-10 h-10 rounded-full object-cover border border-gray-600 bg-gray-700"
                  />
                  <div>
                    <p className="font-semibold text-white text-sm">{review.name}</p>
                    <p className="text-gray-400 text-xs">{review.subscribers}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── MEET THE TEAM ────────────────────────────────────────────────────── */}
      <section id="team" className="py-20 lg:py-32 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-gray-900 via-gray-900 to-black relative">
        <div className="max-w-4xl mx-auto relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-6xl font-bold mb-6 bg-gradient-to-r from-white via-gray-200 to-white bg-clip-text text-transparent">
              Meet Team DeVerse
            </h2>
            <p className="text-lg sm:text-xl bg-gradient-to-r from-gray-400 via-gray-300 to-gray-400 bg-clip-text text-transparent max-w-3xl mx-auto">
              The creative mind behind DeVerse Studios.
            </p>
          </div>

          <div className="flex justify-center">
            {teamMembers.map((member, index) => (
              <div key={index} className="group text-center max-w-md w-full">
                <div className="relative mb-8">
                  <div className="aspect-square max-w-xs mx-auto bg-gradient-to-br from-gray-700 via-gray-800 to-gray-700 rounded-2xl overflow-hidden shadow-2xl border border-gray-600 group-hover:border-red-500/40 transition-all duration-500">
                    {/* TODO: Replace with your actual photo — update image path in teamMembers array above */}
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent"></div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <h3 className="text-2xl lg:text-3xl font-bold mb-2 bg-gradient-to-r from-white via-gray-200 to-white bg-clip-text text-transparent">
                      {member.name}
                    </h3>
                    <p className="text-lg text-red-400 font-medium mb-4">
                      {member.role}
                    </p>
                  </div>
                  <p className="text-lg bg-gradient-to-r from-gray-400 via-gray-300 to-gray-400 bg-clip-text text-transparent leading-relaxed">
                    {member.bio}
                  </p>
                  <div className="flex justify-center space-x-4 pt-4">
                    <a href={member.linkedin} target="_blank" rel="noopener noreferrer" className="p-3 bg-gradient-to-r from-gray-800 to-gray-700 hover:from-white hover:to-gray-100 text-white hover:text-black rounded-full transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-110">
                      <Linkedin className="w-5 h-5" />
                    </a>
                    {/* TODO: Update twitter link in teamMembers array once you have an X/Twitter handle */}
                    <a href={member.twitter} target="_blank" rel="noopener noreferrer" className="p-3 bg-gradient-to-r from-gray-800 to-gray-700 hover:from-white hover:to-gray-100 text-white hover:text-black rounded-full transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-110">
                      <Twitter className="w-5 h-5" />
                    </a>
                    <a href={`mailto:${member.email}`} className="p-3 bg-gradient-to-r from-gray-800 to-gray-700 hover:from-white hover:to-gray-100 text-white hover:text-black rounded-full transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-110">
                      <Mail className="w-5 h-5" />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── ABOUT ────────────────────────────────────────────────────────────── */}
      <section id="about" className="py-20 lg:py-32 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-black via-black to-gray-900 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-tr from-red-900/10 via-transparent to-gray-800/20"></div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div>
              <h2 className="text-3xl sm:text-4xl lg:text-6xl font-bold mb-8 bg-gradient-to-r from-white via-gray-200 to-white bg-clip-text text-transparent">
                About DeVerse Studios
              </h2>
              <p className="text-lg sm:text-xl bg-gradient-to-r from-gray-400 via-gray-300 to-gray-400 bg-clip-text text-transparent leading-relaxed mb-6">
                DeVerse Studios is a media production company dedicated to assisting content creators and brands in growing their audiences and customer base to reach their full potential.
              </p>
              <p className="text-lg sm:text-xl bg-gradient-to-r from-gray-400 via-gray-300 to-gray-400 bg-clip-text text-transparent leading-relaxed mb-8">
                We've produced <strong className="text-white">539+ videos</strong>, generated over <strong className="text-white">1.2 million views</strong>, and grown Instagram pages from zero to <strong className="text-white">60,000+ followers</strong> in under 6 months. From talking-head edits to viral Shorts, we bring the same dedication to every frame.
              </p>

              <div className="mb-8">
                <p className="text-sm text-gray-400 uppercase tracking-wider mb-3">Tools & Software</p>
                <div className="flex flex-wrap gap-2">
                  {skills.map((skill, i) => (
                    <span key={i} className="px-3 py-1 text-xs bg-gray-800 border border-gray-700 rounded-full text-gray-300">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mb-8">
                <p className="text-sm text-gray-400 uppercase tracking-wider mb-3">Content Categories</p>
                <div className="flex flex-wrap gap-2">
                  {categories.map((cat, i) => (
                    <span key={i} className="px-3 py-1 text-xs bg-red-500/10 border border-red-500/20 rounded-full text-red-400">
                      {cat}
                    </span>
                  ))}
                </div>
              </div>

              {/* Work With Us → pre-filled project inquiry email */}
              <a href={mailto.startProject}>
                <Button className="bg-gradient-to-r from-white via-gray-100 to-white text-black hover:from-gray-100 hover:via-white hover:to-gray-100 px-8 py-4 text-lg rounded-full transition-all duration-300 shadow-lg hover:shadow-xl">
                  Work With Us
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </a>
            </div>

            <div className="relative">
              <div className="aspect-square bg-gradient-to-br from-gray-700 via-gray-800 to-gray-700 rounded-2xl overflow-hidden shadow-2xl border border-gray-600">
                {/* TODO: Replace with a real behind-the-scenes / studio photo
                    Place in public/images/about-studio.jpg and update src below */}
                <img
                  src="https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="DeVerse Studios at work"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent"></div>
              </div>
              <div className="absolute -bottom-4 -left-4 bg-gray-900 border border-gray-700 rounded-xl px-4 py-3 shadow-2xl">
                <p className="text-xs text-gray-400">Content Styles</p>
                <div className="flex flex-wrap gap-1 mt-1 max-w-[200px]">
                  {styles.slice(0, 5).map((s, i) => (
                    <span key={i} className="text-xs text-white font-medium">{s}{i < 4 ? " ·" : "..."}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── CTA ──────────────────────────────────────────────────────────────── */}
      <section id="contact" className="py-20 lg:py-32 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-gray-900 via-gray-900 to-black relative">
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h2 className="text-3xl sm:text-4xl lg:text-6xl font-bold mb-8 bg-gradient-to-r from-white via-gray-200 to-white bg-clip-text text-transparent">
            Ready to grow
            <br />
            your channel?
          </h2>
          <p className="text-lg sm:text-xl bg-gradient-to-r from-gray-400 via-gray-300 to-gray-400 bg-clip-text text-transparent mb-12 max-w-2xl mx-auto">
            Let's discuss how we can help you create content that grows your audience and builds your brand.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            {/* Start a Project → pre-filled project inquiry email */}
            <a href={mailto.startProject}>
              <Button className="bg-gradient-to-r from-white via-gray-100 to-white text-black hover:from-gray-100 hover:via-white hover:to-gray-100 px-8 py-4 text-lg rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl">
                Start a Project
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </a>
            {/* Schedule a Call → pre-filled call request email */}
            <a href={mailto.scheduleCall}>
              <Button variant="outline" className="border-2 border-gray-600 bg-gradient-to-r from-transparent to-gray-800/50 text-white hover:bg-gradient-to-r hover:from-white hover:to-gray-100 hover:text-black hover:border-white px-8 py-4 text-lg rounded-full transition-all duration-300 shadow-md hover:shadow-lg">
                Schedule a Call
              </Button>
            </a>
          </div>
        </div>
      </section>

      {/* ─── FOOTER ───────────────────────────────────────────────────────────── */}
      <footer className="bg-gradient-to-b from-black via-black to-gray-900 text-white py-16 px-4 sm:px-6 lg:px-8 relative overflow-hidden border-t border-gray-800">
        <div className="absolute inset-0 bg-gradient-to-tr from-gray-800/20 via-transparent to-gray-700/20"></div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
            <div className="md:col-span-2">
              {/* Logo — same as nav, from public/images/deverse.png */}
              <div className="mb-4">
                <img
                  src="/images/deverse.jpg"
                  alt="DeVerse Studios"
                  className="h-8 w-auto object-contain"
                />
              </div>
              <p className="bg-gradient-to-r from-gray-400 via-gray-300 to-gray-400 bg-clip-text text-transparent text-lg max-w-md">
                A media production company dedicated to helping content creators and brands grow their audiences and reach their full potential.
              </p>
            </div>

            <div>
              <h4 className="font-bold mb-4 bg-gradient-to-r from-white to-gray-200 bg-clip-text text-transparent">Services</h4>
              <ul className="space-y-2">
                {/* Footer service links → each opens a pre-filled service-specific email */}
                <li><a href={mailto.service("Video Editing")}     className="text-gray-400 hover:text-white transition-all duration-300">Video Editing</a></li>
                <li><a href={mailto.service("Thumbnail Design")}  className="text-gray-400 hover:text-white transition-all duration-300">Thumbnail Design</a></li>
                <li><a href={mailto.service("Channel Management")}className="text-gray-400 hover:text-white transition-all duration-300">Channel Management</a></li>
                <li><a href={mailto.service("Creative Direction")}className="text-gray-400 hover:text-white transition-all duration-300">Creative Direction</a></li>
                <li><a href={mailto.service("YouTube Strategy")}  className="text-gray-400 hover:text-white transition-all duration-300">YouTube Strategy</a></li>
                <li><a href={mailto.service("Scriptwriting")}     className="text-gray-400 hover:text-white transition-all duration-300">Scriptwriting</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-4 bg-gradient-to-r from-white to-gray-200 bg-clip-text text-transparent">Contact</h4>
              <ul className="space-y-2">
                <li>
                  <a href={mailto.startProject} className="text-gray-400 hover:text-white transition-all duration-300">
                    studiodeverse@gmail.com
                  </a>
                </li>
                <li className="text-gray-400">New Delhi, India</li>
              </ul>
              <div className="mt-4 space-y-2">
                <a href="https://ytjobs.co/talent/profile/139663" target="_blank" rel="noopener noreferrer" className="text-red-400 hover:text-red-300 text-sm transition-colors duration-300 flex items-center gap-1">
                  <Youtube className="w-4 h-4" />
                  YTJobs Profile
                </a>
                <a href="https://www.linkedin.com/in/yuvraj-bhatia-20bb31239/" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white text-sm transition-colors duration-300 flex items-center gap-1">
                  <Linkedin className="w-4 h-4" />
                  LinkedIn
                </a>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8 flex flex-col sm:flex-row justify-between items-center">
            <p className="text-gray-400 mb-4 sm:mb-0">© 2026 DeVerse Studios. All rights reserved.</p>
            <div className="flex space-x-6">
              <a href="#" className="text-gray-400 hover:text-white transition-all duration-300">Privacy</a>
              <a href="#" className="text-gray-400 hover:text-white transition-all duration-300">Terms</a>
            </div>
          </div>
        </div>
      </footer>

    </div>
  );
};
