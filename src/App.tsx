import { useState } from 'react'
import { Helmet } from 'react-helmet-async';
import Navbar from './components/Navbar';
import BackgroundCanvas from './components/BackgroundCanvas';
import AIAssistantModal from './components/AIAssistantModal';
import ProfileCard from './components/ProfileCard/ProfileCard';
import devIllustration from './assets/developer_illustration.png';

function App() {
  const [activeSkillCategory, setActiveSkillCategory] = useState('all')
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleFormSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    console.log('Form submitted:', formData)
    setFormData({ name: '', email: '', message: '' })
    alert('Message received! Thank you for reaching out.')
  }

  const skillCategories = [
    { id: 'all', label: 'All Stack' },
    { id: 'backend', label: 'Backend & DB' },
    { id: 'frontend', label: 'Frontend & UI' },
    { id: 'languages', label: 'Languages & Tools' },
  ]

  const skillsList = [
    // Backend & DB
    {
      name: 'Laravel',
      category: 'backend',
      icon: (
        <svg className="w-7 h-7 sm:w-8 sm:h-8 text-[#FF2D20]" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ),
    },
    {
      name: 'PHP',
      category: 'backend',
      icon: (
        <svg className="w-7 h-7 sm:w-8 sm:h-8 transition-transform duration-300 group-hover:scale-110 drop-shadow-sm" viewBox="0 0 120 65" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Oval Background */}
          <ellipse cx="60" cy="32.5" rx="58" ry="30" fill="#777BB4" stroke="#4F5B93" strokeWidth="2.5" />
          {/* Stylized Italic 'php' Letters */}
          <g fill="#000000" stroke="#FFFFFF" strokeWidth="2" strokeLinejoin="round">
            <path d="M 23 15 h 16 c 7 0 11 3 10 9 c -1 6 -7 9 -14 9 h -5 l -3 16 h -8 z M 34 22 l -2 10 h 4 c 4 0 6 -2 7 -5 c 1 -3 -1 -5 -5 -5 z" />
            <path d="M 47 15 h 8 l -3 16 h 10 l 3 -16 h 8 l -8 34 h -8 l 3 -12 h -10 l -3 12 h -8 z" />
            <path d="M 72 15 h 16 c 7 0 11 3 10 9 c -1 6 -7 9 -14 9 h -5 l -3 16 h -8 z M 83 22 l -2 10 h 4 c 4 0 6 -2 7 -5 c 1 -3 -1 -5 -5 -5 z" />
          </g>
        </svg>
      ),
    },
    {
      name: 'Node.js',
      category: 'backend',
      icon: (
        <svg className="w-7 h-7 sm:w-8 sm:h-8 transition-transform duration-300 group-hover:scale-110 drop-shadow-sm" viewBox="0 0 256 289" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Main Node.js 3D Hexagon Facets */}
          <path d="M128 0L3.8 71.7v143.4L128 286.8l124.2-71.7V71.7L128 0z" fill="#5FA04E" />
          <path d="M128 0v143.4l124.2 71.7V71.7L128 0z" fill="#43853D" />
          <path d="M128 143.4L3.8 215.1l124.2 71.7V143.4z" fill="#398235" />
          <path d="M128 0L3.8 71.7h248.4L128 0z" fill="#68A063" opacity="0.3" />
        </svg>
      ),
    },


    {
      name: 'Express.js',
      category: 'backend',
      icon: (
        <svg className="w-7 h-7 sm:w-8 sm:h-8 text-slate-100" viewBox="0 0 24 24" fill="currentColor">
          <path d="M24 18.272h-4.718l-4.04-5.836-4.053 5.836H6.471l6.19-8.736-5.845-8.272h4.718l3.714 5.344 3.729-5.344H23.5l-5.874 8.272zM0 12c0-3.315 2.686-6 6-6h.5v2.5H6c-1.933 0-3.5 1.567-3.5 3.5s1.567 3.5 3.5 3.5h.5V18H6c-3.314 0-6-2.685-6-6z" />
        </svg>
      ),
    },
    {
      name: 'MySQL',
      category: 'backend',
      icon: (
        <svg className="w-7 h-7 sm:w-8 sm:h-8 transition-transform duration-300 group-hover:scale-110 drop-shadow-sm" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Orange Database Stack */}
          <ellipse cx="42.5" cy="46" rx="27.5" ry="12.5" fill="#F5921E" />
          <path d="M15 48v12c0 6.9 12.3 12.5 27.5 12.5S70 66.9 70 60V48c-4.6 5.8-15.1 9.5-27.5 9.5S19.6 53.8 15 48Z" fill="#F5921E" />
          <path d="M15 63v12c0 6.9 12.3 12.5 27.5 12.5S70 81.9 70 75V63c-4.6 5.8-15.1 9.5-27.5 9.5S19.6 68.8 15 63Z" fill="#F5921E" />
          <path d="M15 78v12c0 6.9 12.3 12.5 27.5 12.5S70 96.9 70 90V78c-4.6 5.8-15.1 9.5-27.5 9.5S19.6 83.8 15 78Z" fill="#F5921E" />

          {/* Cyan Blue Dolphin Outline */}
          <path d="M42 22.8c-2.7 0-5.4 1.7-7.1 4.1-2.4 3.4-2.2 8.4.5 13.3 2.7 4.8 7.5 9.7 11.1 14.3.6.8.4 8.2-.1 12.9-.8 6.6.9 11.8 5.2 14.6 3.3 2.2 7.8 1.8 10.1-1 2-2.4 1.8-7.5-.5-12.9-2.4-5.7 1.1-14.3 14.5-8.2 8.8 4.1 17.7 8.8 24.3 11 5.7 1.9 11.1 2.9 16.2 2.4 5.2-.5 7.1-2 3.3-3.4-5.2-1.9-10.9-6.5-14.9-11.8-6.6-8.8-19.7-23.5-32.8-30.3-7.7-3.9-15.8-6.2-20.5-6.2zm9.2 12.4c-1.1 0-1.9 1.8-.8 3.1.5.6 2 1.1 2.9.5.8-.8.3-3.6-2.1-3.6z" fill="#00A4E4" />
        </svg>
      ),
    },
    {
      name: 'Supabase',
      category: 'backend',
      icon: (
        <svg className="w-7 h-7 sm:w-8 sm:h-8 text-[#3ECF8E]" viewBox="0 0 24 24" fill="currentColor">
          <path d="M13.35 2.1a1 1 0 0 0-1.4 0L2.7 11.35a1 1 0 0 0 .7 1.71h7.95v8.84a1 1 0 0 0 1.7.7l9.25-9.25a1 1 0 0 0-.7-1.71h-8.25V2.1z" />
        </svg>
      ),
    },
    {
      name: 'MongoDB',
      category: 'backend',
      icon: (
        <svg className="w-7 h-7 sm:w-8 sm:h-8 transition-transform duration-300 group-hover:scale-110 drop-shadow-sm" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M11.75 1.2C11.75 1.2 4.5 7.2 4.5 13.8C4.5 18 8.2 21.3 11.75 22.2V1.2Z" fill="#4DB33D" />
          <path d="M12.25 1.2V22.2C15.8 21.3 19.5 18 19.5 13.8C19.5 7.2 12.25 1.2 12.25 1.2Z" fill="#3F9E38" />
          <path d="M11.2 20.8L10.8 23.8H13.2L12.8 20.8H11.2Z" fill="#C5C0B0" />
        </svg>
      ),
    },

    // Frontend & UI
    {
      name: 'React.js',
      category: 'frontend',
      icon: (
        <svg className="w-7 h-7 sm:w-8 sm:h-8 text-[#61DAFB] animate-[spin_12s_linear_infinite]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <ellipse cx="12" cy="12" rx="10" ry="4.5" />
          <ellipse cx="12" cy="12" rx="10" ry="4.5" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="10" ry="4.5" transform="rotate(120 12 12)" />
          <circle cx="12" cy="12" r="2" fill="currentColor" />
        </svg>
      ),
    },
    {
      name: 'TypeScript',
      category: 'frontend',
      icon: (
        <svg className="w-7 h-7 sm:w-8 sm:h-8 text-[#3178C6]" viewBox="0 0 24 24" fill="currentColor">
          <path d="M1.5 0h21A1.5 1.5 0 0 1 24 1.5v21a1.5 1.5 0 0 1-1.5 1.5h-21A1.5 1.5 0 0 1 0 22.5v-21A1.5 1.5 0 0 1 1.5 0zM13.71 17.86c1.55 0 2.66-.76 3.12-1.92l-1.57-.96c-.27.71-.85 1.14-1.55 1.14-.94 0-1.57-.61-1.57-1.53V10.8h-1.96v3.89c0 2.05 1.27 3.17 3.53 3.17zm6.39-.08c1.94 0 3.15-.99 3.15-2.58 0-1.48-.92-2.21-2.48-2.69l-.69-.21c-.81-.25-1.12-.48-1.12-.96 0-.52.44-.88 1.15-.88.75 0 1.25.32 1.56.96l1.52-.96c-.52-1.07-1.59-1.63-3.08-1.63-1.89 0-3.09 1.01-3.09 2.53 0 1.45.89 2.2 2.37 2.65l.68.21c.88.27 1.22.54 1.22 1.04 0 .61-.53.99-1.28.99-.96 0-1.57-.45-1.94-1.28l-1.57.9c.56 1.27 1.83 1.91 3.6 1.91z" />
        </svg>
      ),
    },
    {
      name: 'Tailwind CSS',
      category: 'frontend',
      icon: (
        <svg className="w-7 h-7 sm:w-8 sm:h-8 text-[#38BDF8]" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 6c-3.3 0-5.3 1.7-6 5 1.3-1.7 2.8-2.3 4.5-1.8 1 0.3 1.7 1 2.5 1.8C14.3 12.3 16 14 20 14c3.3 0 5.3-1.7 6-5-1.3 1.7-2.8 2.3-4.5 1.8-1-0.3-1.7-1-2.5-1.8C17.7 7.7 16 6 12 6zM6 14c-3.3 0-5.3 1.7-6 5 1.3-1.7 2.8-2.3 4.5-1.8 1 0.3 1.7 1 2.5 1.8C5.3 20.3 7 22 11 22c3.3 0 5.3-1.7 6-5-1.3 1.7-2.8 2.3-4.5 1.8-1-0.3-1.7-1-2.5-1.8C7.7 15.7 6 14 6 14z" />
        </svg>
      ),
    },
    {
      name: 'HTML5 & CSS3',
      category: 'frontend',
      icon: (
        <svg className="w-7 h-7 sm:w-8 sm:h-8 text-orange-400" viewBox="0 0 24 24" fill="currentColor">
          <path d="M1.5 0h21l-1.91 21.563L11.97 24l-8.564-2.438L1.5 0zm7.031 9.75l-.232-2.625h10.059l.23-2.625H5.451l.693 7.875h8.261l-.317 3.488-2.118.572-2.126-.572-.135-1.523H7.075l.266 3.012 4.629 1.285 4.639-1.285.641-7.102H8.531z" />
        </svg>
      ),
    },

    // Languages & Tools
    {
      name: 'JavaScript',
      category: 'frontend',
      icon: (
        <svg className="w-7 h-7 sm:w-8 sm:h-8 transition-transform duration-300 group-hover:scale-110 drop-shadow-sm" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Outer Shield Left */}
          <path d="M6.5 0L14.8 93.6L50 104V0H6.5Z" fill="#D4B830" />
          {/* Outer Shield Right */}
          <path d="M50 0V104L85.2 93.6L93.5 0H50Z" fill="#F0DB4F" />
          {/* Inner Inset Right */}
          <path d="M50 11.3V92.9L81.5 83.6L88.2 11.3H50Z" fill="#F7DF1E" />
          {/* Letter 'J' (White) */}
          <path d="M30.7 27.5H44v36.6l-13.3-3.7v-32.9z" fill="#FFFFFF" />
          {/* Letter 'S' (White) */}
          <path d="M55.3 27.5h27.4v10.5H68.6v5.2h14.1v20.9H55.3V53.6h14.1v-5.2H55.3V27.5z" fill="#FFFFFF" />
        </svg>
      ),
    },
    {
      name: 'Python',
      category: 'backend',
      icon: (
        <svg className="w-7 h-7 sm:w-8 sm:h-8 transition-transform duration-300 group-hover:scale-110 drop-shadow" viewBox="0 0 110 110" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="py-blue-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#3776AB" />
              <stop offset="100%" stopColor="#2D5E88" />
            </linearGradient>
            <linearGradient id="py-yellow-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFD43B" />
              <stop offset="100%" stopColor="#FFE066" />
            </linearGradient>
          </defs>
          <path d="M54.5 2C27 2 27.8 13.9 27.8 13.9l.1 14.4h27.8v3.9H16.2S2 30.6 2 58.2c0 27.5 12.3 26.5 12.3 26.5h7.3V74.3s-.4-12.3 12.3-12.3h27.4s11.9.2 11.9-11.7V13.9S75.8 2 54.5 2zm-12 8.4c2.5 0 4.5 2 4.5 4.5s-2 4.5-4.5 4.5-4.5-2-4.5-4.5 2-4.5 4.5-4.5z" fill="url(#py-blue-grad)" />
          <path d="M55.5 108c27.5 0 26.7-11.9 26.7-11.9l-.1-14.4H54.3v-3.9h39.5s14.2 1.6 14.2-26c0-27.5-12.3-26.5-12.3-26.5h-7.3v10.4s.4 12.3-12.3 12.3H48.7s-11.9-.2-11.9 11.7v36.4s-2.6 11.9 18.7 11.9zm12-8.4c-2.5 0-4.5-2-4.5-4.5s2-4.5 4.5-4.5 4.5 2 4.5 4.5-2 4.5-4.5 4.5z" fill="url(#py-yellow-grad)" />
        </svg>
      ),
    },
    {
      name: 'Git & GitHub',
      category: 'languages',
      icon: (
        <svg className="w-7 h-7 sm:w-8 sm:h-8 text-[#F05032]" viewBox="0 0 24 24" fill="currentColor">
          <path d="M2.6 10.59L11.4 1.8c.78-.78 2.05-.78 2.83 0l2.58 2.58-3.66 3.66c-.34-.12-.73-.04-1.02.24-.4.4-.44 1.01-.15 1.47L9.12 12.6c-.46-.29-1.07-.25-1.47.15-.59.59-.59 1.54 0 2.12.59.59 1.54.59 2.12 0 .4-.4.44-1.01.15-1.47l2.81-2.81c.3.12.63.14.93.04l3.52 3.52c-.08.28-.05.59.09.86.34.69 1.19.96 1.88.62.69-.34.96-1.19.62-1.88-.26-.53-.8-.84-1.37-.8-.21.01-.42.08-.6.19l-3.46-3.46c.12-.3.14-.63.04-.93l3.63-3.63 4.41 4.41c.78.78.78 2.05 0 2.83l-8.8 8.8c-.78.78-2.05.78-2.83 0L2.6 13.42c-.78-.78-.78-2.05 0-2.83z" />
        </svg>
      ),
    },
    {
      name: 'Postman',
      category: 'languages',
      icon: (
        <svg className="w-7 h-7 sm:w-8 sm:h-8 transition-transform duration-300 group-hover:scale-110 drop-shadow-sm" viewBox="0 0 512 512" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="256" cy="256" r="256" fill="#FF6C37" />
          <path d="M370.2 98.4c-20.4 0-37 16.6-37 37 0 20.4 16.6 37 37 37s37-16.6 37-37c0-20.4-16.6-37-37-37zm8.4 42.1l-16.8-16.8h16.8v16.8zM209.6 241.1l122.5-97.1 17.9 17.9-97.1 122.5-43.3-43.3zm-25.6 28.2l35.8 35.8-117.6 117.6-20.5-10.3 102.3-143.1zm104.9-81.8l33.3 33.3-92 117.6-23-23 81.7-127.9z" fill="#FFFFFF" />
        </svg>
      ),
    },
    {
      name: 'Cursor',
      category: 'languages',
      icon: (
        <svg className="w-7 h-7 sm:w-8 sm:h-8 text-cyan-400" viewBox="0 0 24 24" fill="currentColor">
          <path d="M11.25 1.5a.75.75 0 01.75 0l9 5.196a.75.75 0 01.375.65v10.392a.75.75 0 01-.375.65l-9 5.196a.75.75 0 01-.75 0l-9-5.196A.75.75 0 011.875 17.74V7.346a.75.75 0 01.375-.65l9-5.196zM12 3.206L4.125 7.755 12 12.304l7.875-4.549L12 3.206zm7.125 5.845L12.75 13.35v8.595l6.375-3.681V9.051zm-7.875 12.894V13.35L3.375 9.051v8.595l6.375 3.681z" />
        </svg>
      ),
    },
    {
      name: 'Google Antigravity',
      category: 'languages',
      icon: (
        <svg className="w-7 h-7 sm:w-8 sm:h-8 transition-transform duration-300 group-hover:scale-110" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="g-anti-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#4285F4" />
              <stop offset="50%" stopColor="#9B51E0" />
              <stop offset="100%" stopColor="#34A853" />
            </linearGradient>
          </defs>
          <path d="M12 2C12 7.52285 7.52285 12 2 12C7.52285 12 12 16.4771 12 22C12 16.4771 16.4771 12 22 12C16.4771 12 12 7.52285 12 2Z" fill="url(#g-anti-grad)" />
        </svg>
      ),
    },
  ]

  const filteredSkills = activeSkillCategory === 'all'
    ? skillsList
    : skillsList.filter((skill) => skill.category === activeSkillCategory)

  return (
    <>
      <Helmet>
        <title>Riddhi Padsala | Laravel Developer </title>
        <meta name="description" content="portfolio for the full stack laravel developer" />
        <meta name="keywords" content="laravel, React, PHP, Nodejs, Riddhi Padsala, portfolio, Full stack Developer, Full stack laravel developer" />
        <meta name="author" content="Riddhi Padsala" />
      </Helmet>
      <div className="bg-slate-950 text-slate-100 antialiased relative overflow-hidden">
        <BackgroundCanvas />
        <Navbar />
        <div className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.16),_transparent_32%),linear-gradient(180deg,_#020617_0%,_#050f24_100%)]">
          <header className="mx-auto flex max-w-[1440px] flex-col gap-6 px-3 sm:px-8 lg:px-12 pt-20 pb-6 sm:pt-28">
            {/* Hero Section */}
            <section id="home" className="relative pt-4 pb-12 sm:pt-6 lg:pt-8 lg:pb-16 overflow-hidden">
              {/* Ambient Background Glows */}
              <div className="pointer-events-none absolute -top-10 left-1/4 -z-10 h-64 sm:h-96 w-64 sm:w-96 rounded-full bg-cyan-500/15 blur-[100px] sm:blur-[120px]"></div>
              <div className="pointer-events-none absolute top-1/3 right-10 -z-10 h-64 sm:h-96 w-64 sm:w-96 rounded-full bg-blue-600/15 blur-[100px] sm:blur-[130px]"></div>

              <div className="grid gap-8 sm:gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
                {/* Left Content Column */}
                <div className="space-y-5 sm:space-y-8">
                  {/* Top Badge */}
                  <div className="inline-flex items-center gap-2.5 rounded-full border border-cyan-500/30 bg-gradient-to-r from-cyan-500/10 via-blue-500/10 to-transparent px-3.5 py-1.5 sm:px-4 sm:py-2 text-xs sm:text-sm font-semibold text-cyan-300 shadow-lg shadow-cyan-500/10 backdrop-blur-md">
                    <span className="relative flex h-2.5 w-2.5">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-cyan-400"></span>
                    </span>
                    Full Stack Developer
                  </div>

                  {/* Main Headline & Subtitle */}
                  <div className="space-y-4">
                    <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-[1.2] sm:leading-[1.15] break-words">
                      Hi, I'm <span className="bg-gradient-to-r from-cyan-400 via-sky-300 to-blue-500 bg-clip-text text-transparent drop-shadow-sm">Riddhi Padsala</span><br></br>Turning Ideas Into Digital Experiences.</h1>
                    <p className="max-w-2xl text-sm sm:text-lg leading-relaxed text-slate-300 font-normal">
                      Experienced Full Stack Developer passionate about creating intelligent systems and scalable web applications. Expertise in <span className="text-cyan-300 font-semibold">Laravel</span>, <span className="text-cyan-300 font-semibold">React.js</span>, <span className="text-cyan-300 font-semibold">Node.js</span>, and Express with strong skills in frontend UI design and backend REST API development.
                    </p>
                  </div>

                  {/* Call to Action Buttons */}
                  <div className="flex flex-wrap items-center gap-2.5 sm:gap-3.5 pt-2">
                    <a
                      href="#projects"
                      className="group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-cyan-400 via-cyan-500 to-blue-600 px-5 sm:px-7 py-3 sm:py-3.5 text-xs sm:text-sm font-bold text-slate-950 shadow-xl shadow-cyan-500/25 transition-all duration-300 hover:scale-105 hover:shadow-cyan-500/40 active:scale-95"
                    >
                      <span>View Projects</span>
                      <svg className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                      </svg>
                    </a>

                    <a
                      href="./assets/Riddhi_laravel_developer.pdf"
                      download="Riddhi_laravel_developer.pdf"
                      className="inline-flex items-center justify-center gap-2 rounded-full border border-cyan-500/40 bg-cyan-500/10 px-4 sm:px-6 py-3 sm:py-3.5 text-xs sm:text-sm font-bold text-cyan-300 backdrop-blur-md transition-all duration-300 hover:bg-cyan-500/20 hover:border-cyan-400 hover:text-white hover:scale-105 shadow-lg shadow-cyan-500/10"
                    >
                      <svg className="w-4 h-4 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                      <span>Download CV</span>
                    </a>

                    <a
                      href="#contact"
                      className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-700/80 bg-slate-900/80 px-4 sm:px-6 py-3 sm:py-3.5 text-xs sm:text-sm font-semibold text-slate-200 backdrop-blur-md transition-all duration-300 hover:border-cyan-500/50 hover:bg-slate-800 hover:text-white hover:scale-105"
                    >
                      <svg className="w-4 h-4 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                      </svg>
                      <span>Let's Connect</span>
                    </a>

                    <a
                      href="https://www.linkedin.com/in/riddhi-padsala-67601b2ab/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center rounded-full border border-slate-700/80 bg-slate-900/80 p-3.5 text-slate-300 backdrop-blur-md transition-all duration-300 hover:border-cyan-500/50 hover:text-white hover:scale-105"
                      title="LinkedIn Profile"
                    >
                      <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z" /></svg>
                    </a>
                  </div>
                </div>

                {/* Right Profile Showcase Card */}
                <div className="relative isolate flex items-center justify-center">
                  {/* Decorative Glow Elements */}
                  <div className="absolute -inset-4 rounded-[2.5rem] bg-gradient-to-r from-cyan-500/20 via-blue-500/20 to-indigo-500/20 blur-2xl -z-10"></div>

                  <div className="relative w-full max-w-md rounded-[2.5rem] border border-slate-800/80 bg-slate-900/80 p-6 shadow-2xl shadow-slate-950/50 backdrop-blur-xl sm:p-8">

                    {/* Profile Picture Frame with Interactive 3D ProfileCard UI */}
                    <ProfileCard
                      avatarUrl="./riddhi_pic2.png"
                      alt="Riddhi Padsala - Full Stack Laravel Developer"
                      holo={0}
                      glare={0}
                      tiltStrength={12}
                      parallax={8}
                      radius={24}
                      enableTilt
                      intro
                      showUserInfo={false}
                      behindGlowEnabled={false}
                      enableMobileTilt={false}
                      theme="dark"
                      className="h-72 sm:h-80"
                      imagePosition="center 20%"
                    />

                    {/* Profile Details Card Footer */}
                    <div className="mt-6 rounded-2xl border border-slate-800/80 bg-slate-950/70 p-5 text-center shadow-inner">
                      <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">Riddhi Padsala</h2>
                      <p className="mt-1 text-xs font-semibold uppercase tracking-[0.25em] text-cyan-400">Full Stack Developer</p>
                      <div className="mt-3 flex items-center justify-center gap-2 text-xs text-slate-400">
                        <svg className="w-3.5 h-3.5 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                        <span>Surat, India • Available for Work</span>
                      </div>
                    </div>

                    {/* Tech Stack Pills */}
                    <div className="mt-4 flex flex-wrap justify-center gap-1.5 pt-1">
                      {['Laravel', 'PHP', 'React', 'Node.js', 'MySQL', 'TypeScript'].map((tech) => (
                        <span key={tech} className="rounded-md border border-slate-800 bg-slate-900/90 px-2.5 py-1 text-[10px] font-medium text-slate-300">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </header>

          <main className="mx-auto max-w-[1440px] px-3 sm:px-8 lg:px-12 pb-8 overflow-hidden space-y-12 sm:space-y-16">
            {/* About Section */}
            <section id="about" className="scroll-mt-28 space-y-6 sm:space-y-8 rounded-2xl sm:rounded-[2.5rem] border border-slate-800/80 bg-slate-900/60 p-4 sm:p-10 lg:p-12 shadow-2xl shadow-slate-950/20 backdrop-blur-xl transition-all duration-300 hover:border-slate-700/80">
              <div className="flex flex-col gap-3">
                <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3.5 py-1 text-xs font-semibold text-cyan-300 w-fit">
                  <span>👤</span> About Me
                </div>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                  Passionate Full Stack <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Laravel & Web Developer</span>
                </h2>
              </div>

              <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
                <div className="space-y-6">
                  <p className="text-base sm:text-lg leading-relaxed text-slate-300">
                    I am a dedicated Full Stack Developer specializing in <strong className="text-cyan-300 font-semibold">Laravel</strong> and modern web ecosystem. With hands-on experience in building robust web applications, REST APIs, and database architecture, I bridge the gap between elegant frontend design and scalable backend systems.
                  </p>
                  <p className="text-base sm:text-lg leading-relaxed text-slate-300">
                    My technical stack includes <strong className="text-cyan-300 font-semibold">PHP / Laravel, React.js, Node.js, Express, MySQL, Supabase, and TypeScript</strong>. I am continuously exploring AI integration tools (like Flowise AI) to build smarter, future-ready digital solutions.
                  </p>

                  {/* Highlights Grid */}
                  <div className="grid gap-4 sm:grid-cols-2 pt-2">
                    <div className="rounded-2xl border border-slate-800/80 bg-slate-950/60 p-4 backdrop-blur-md transition-all duration-300 hover:border-cyan-500/30">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-300 font-bold border border-cyan-500/20">
                          ⚡
                        </div>
                        <div>
                          <h4 className="text-sm font-bold text-white">Backend Mastery</h4>
                          <p className="text-xs text-slate-400">Laravel REST APIs & DB Design</p>
                        </div>
                      </div>
                    </div>

                    <div className="rounded-2xl border border-slate-800/80 bg-slate-950/60 p-4 backdrop-blur-md transition-all duration-300 hover:border-cyan-500/30">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/10 text-blue-300 font-bold border border-blue-500/20">
                          ⚛️
                        </div>
                        <div>
                          <h4 className="text-sm font-bold text-white">Frontend Precision</h4>
                          <p className="text-xs text-slate-400">React.js & Tailwind Interfaces</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right Side Developer Illustration Showcase Card */}
                <div className="relative isolate flex items-center justify-center">
                  <div className="absolute -inset-3 rounded-[2.5rem] bg-gradient-to-tr from-cyan-500/20 via-blue-500/15 to-indigo-500/20 blur-xl -z-10"></div>

                  <div className="relative w-full max-w-sm rounded-[2.5rem] border border-slate-800/80 bg-slate-950/80 p-5 shadow-2xl backdrop-blur-xl transition-all duration-500 hover:border-cyan-500/40 hover:shadow-cyan-500/10">

                    <div className="relative overflow-hidden rounded-[2rem] p-[2px] bg-gradient-to-b from-cyan-400 via-blue-500 to-indigo-600 shadow-lg shadow-cyan-500/10">
                      <div className="overflow-hidden rounded-[calc(2rem-2px)] bg-slate-950">
                        <img
                          src={devIllustration}
                          alt="Full Stack Web Development & Clean Code Concept"
                          className="h-64 sm:h-72 w-full object-cover object-center transition-transform duration-500 hover:scale-105"
                        />
                      </div>
                    </div>

                    <div className="mt-4 rounded-2xl border border-slate-800/80 bg-slate-900/60 p-4 text-center">
                      <p className="text-sm font-bold text-white tracking-wide">Scalable Web & API Solutions</p>
                      <p className="text-xs text-cyan-400 font-medium mt-1">Laravel • React • Node.js • MySQL</p>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Skills Section */}
            <section id="skills" className="scroll-mt-28 rounded-2xl sm:rounded-[2.5rem] border border-slate-800/80 bg-slate-900/60 p-4 sm:p-10 lg:p-12 shadow-2xl shadow-slate-950/20 backdrop-blur-xl transition-all duration-300 hover:border-slate-700/80">
              <div className="flex flex-col gap-3">
                <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3.5 py-1 text-xs font-semibold text-cyan-300 w-fit">
                  <span>⚡</span> Technical Skills
                </div>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                  Core <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Development Stack</span>
                </h2>
              </div>

              {/* Filter Tabs Header */}
              <div className="mt-6 sm:mt-8 flex flex-wrap items-center gap-1.5 sm:gap-2.5 rounded-2xl sm:rounded-full border border-slate-800/80 bg-slate-950/70 p-1.5 sm:p-2 w-full sm:w-fit backdrop-blur-md shadow-inner">
                {skillCategories.map((cat) => {
                  const isActive = activeSkillCategory === cat.id
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setActiveSkillCategory(cat.id)}
                      className={`rounded-full px-3.5 sm:px-5 py-2 sm:py-2.5 text-xs sm:text-sm font-bold transition-all duration-300 ${isActive
                        ? 'bg-gradient-to-r from-cyan-500 via-blue-500 to-indigo-600 text-white shadow-lg shadow-cyan-500/30 scale-105'
                        : 'text-slate-400 hover:text-white hover:bg-slate-900/80'
                        }`}
                    >
                      {cat.label}
                    </button>
                  )
                })}
              </div>

              {/* Filtered Grid Cards */}
              <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3.5 sm:gap-4.5">
                {filteredSkills.map((skill) => (
                  <div
                    key={skill.name}
                    className="group flex flex-col items-center justify-center p-3.5 sm:p-4 rounded-2xl border border-slate-800/80 bg-slate-950/80 backdrop-blur-md shadow-xl transition-all duration-300 hover:border-cyan-500/50 hover:bg-slate-900/90 hover:shadow-2xl hover:shadow-cyan-500/15 hover:-translate-y-1.5"
                  >
                    {/* Circular Icon Container */}
                    <div className="relative mb-2.5 flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-full border border-slate-700/60 bg-gradient-to-b from-slate-900 via-slate-950 to-slate-950 p-2.5 shadow-inner group-hover:border-cyan-400/60 group-hover:shadow-[0_0_20px_rgba(56,189,248,0.25)] transition-all duration-300">
                      <div className="absolute inset-0 rounded-full bg-cyan-500/10 blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                      {skill.icon}
                    </div>

                    <h4 className="text-xs sm:text-sm font-bold text-white group-hover:text-cyan-300 transition-colors text-center truncate w-full">
                      {skill.name}
                    </h4>
                  </div>
                ))}
              </div>
            </section>

            {/* Experience Section */}
            <section id="experience" className="scroll-mt-28 rounded-2xl sm:rounded-[2.5rem] border border-slate-800/80 bg-slate-900/60 p-4 sm:p-10 lg:p-12 shadow-2xl shadow-slate-950/20 backdrop-blur-xl transition-all duration-300 hover:border-slate-700/80">
              {/* Section Header */}
              <div className="flex flex-col gap-3">
                <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3.5 py-1 text-xs font-semibold text-cyan-300 w-fit shadow-sm">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-400"></span>
                  </span>
                  Career History
                </div>
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                  <div>
                    <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                      Work History & <span className="bg-gradient-to-r from-cyan-400 via-sky-300 to-blue-500 bg-clip-text text-transparent">Industry Journey</span>
                    </h2>
                  </div>
                </div>
              </div>

              {/* Vertical Timeline Container */}
              <div className="mt-10 relative pl-4 sm:pl-8 border-l-2 border-slate-800 space-y-8 sm:space-y-10">

                {/* Experience 1: Orpol Infotech */}
                <article className="group relative">
                  {/* Timeline Bullet Node */}
                  <div className="absolute -left-[23px] sm:-left-[39px] top-4 flex h-6 w-6 items-center justify-center rounded-full border-2 border-teal-400 bg-slate-950 shadow-[0_0_12px_rgba(45,212,191,0.6)] group-hover:bg-teal-400 transition-colors duration-300">
                    <div className="h-2 w-2 rounded-full bg-teal-400 group-hover:bg-slate-950 transition-colors duration-300"></div>
                  </div>

                  <div className="rounded-2xl sm:rounded-[2rem] border border-slate-800/90 bg-slate-950/80 p-4 sm:p-8 shadow-xl backdrop-blur-md transition-all duration-300 group-hover:border-teal-500/40 group-hover:shadow-2xl group-hover:shadow-teal-500/10 group-hover:-translate-y-1">
                    {/* Card Top Header */}
                    <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-800/80 pb-5">
                      <div className="flex items-center gap-4">
                        {/* Logo Badge Container */}
                        <div className="flex h-14 w-14 sm:h-16 sm:w-16 items-center justify-center rounded-2xl border border-teal-500/30 bg-white p-2 shadow-md shadow-teal-500/10 transition-transform duration-300 group-hover:scale-105 shrink-0">
                          <img src="./orpol_logo.png" alt="Orpol Infotech Logo" className="max-h-full max-w-full object-contain rounded-xl" />
                        </div>
                        <div>
                          <div className="flex items-center gap-2 flex-wrap">
                            <h3 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight group-hover:text-teal-300 transition-colors">
                              Orpol Infotech
                            </h3>
                            <span className="rounded-full bg-teal-500/10 border border-teal-500/30 px-3 py-0.5 text-[11px] font-bold text-teal-300">
                              Current Role
                            </span>
                          </div>
                          <p className="text-xs sm:text-sm text-slate-400 font-medium mt-1 flex items-center gap-2">
                            <span className="text-teal-400 font-semibold">Employee</span> • <span>Surat, Gujarat</span>
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <span className="inline-flex items-center gap-2 rounded-full border border-teal-500/30 bg-teal-500/10 px-4 py-1.5 text-xs font-bold text-teal-300 shadow-inner">
                          <svg className="w-3.5 h-3.5 text-teal-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                          </svg>
                          May 2026 – Present
                        </span>
                      </div>
                    </div>

                    {/* Achievements List */}
                    <ul className="mt-5 space-y-3 text-xs sm:text-sm text-slate-300 leading-relaxed">
                      <li className="flex items-start gap-3">
                        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-teal-500/10 text-teal-400 text-xs font-bold mt-0.5 border border-teal-500/20">
                          ✓
                        </span>
                        <span>Assisted in developing and maintaining the <strong>Spencart</strong> project's REST API with <strong>Laravel</strong> and <strong>MySQL</strong>.</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-teal-500/10 text-teal-400 text-xs font-bold mt-0.5 border border-teal-500/20">
                          ✓
                        </span>
                        <span>Implemented new features, optimized backend API endpoints, and resolved critical bugs to ensure smooth project functionality.</span>
                      </li>
                    </ul>

                    {/* Technology Tags */}
                    <div className="mt-6 pt-4 border-t border-slate-800/60 flex flex-wrap items-center gap-2">
                      <span className="text-xs font-semibold text-slate-400 mr-1 uppercase tracking-wider">Tech Used:</span>
                      {['Spencart Project', 'Laravel REST API', 'MySQL', 'Feature Development', 'Bug Fixing'].map((tag) => (
                        <span key={tag} className="rounded-xl border border-slate-800 bg-slate-900/90 px-3 py-1 text-xs font-medium text-slate-300 transition-colors group-hover:border-teal-500/30 group-hover:text-teal-200">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>

                {/* Experience 2: PlanicsDev Infotech LLP */}
                <article className="group relative">
                  {/* Timeline Bullet Node */}
                  <div className="absolute -left-[23px] sm:-left-[39px] top-4 flex h-6 w-6 items-center justify-center rounded-full border-2 border-purple-400 bg-slate-950 shadow-[0_0_12px_rgba(168,85,247,0.6)] group-hover:bg-purple-400 transition-colors duration-300">
                    <div className="h-2 w-2 rounded-full bg-purple-400 group-hover:bg-slate-950 transition-colors duration-300"></div>
                  </div>

                  <div className="rounded-2xl sm:rounded-[2rem] border border-slate-800/90 bg-slate-950/80 p-4 sm:p-8 shadow-xl backdrop-blur-md transition-all duration-300 group-hover:border-purple-500/40 group-hover:shadow-2xl group-hover:shadow-purple-500/10 group-hover:-translate-y-1">
                    {/* Card Top Header */}
                    <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-800/80 pb-5">
                      <div className="flex items-center gap-4">
                        {/* Logo Badge Container */}
                        <div className="flex h-14 w-14 sm:h-16 sm:w-16 items-center justify-center rounded-2xl border border-purple-500/30 bg-white p-2 shadow-md shadow-purple-500/10 transition-transform duration-300 group-hover:scale-105 shrink-0">
                          <img src="./planicsdev_logo.png" alt="PlanicsDev Infotech LLP Logo" className="max-h-full max-w-full object-contain rounded-xl" />
                        </div>
                        <div>
                          <div className="flex items-center gap-2 flex-wrap">
                            <h3 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight group-hover:text-purple-300 transition-colors">
                              PlanicsDev Infotech LLP
                            </h3>
                          </div>
                          <p className="text-xs sm:text-sm text-slate-400 font-medium mt-1 flex items-center gap-2">
                            <span className="text-purple-400 font-semibold">Intern + Employee</span> • <span>Surat, Gujarat</span>
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <span className="inline-flex items-center gap-2 rounded-full border border-purple-500/30 bg-purple-500/10 px-4 py-1.5 text-xs font-bold text-purple-300 shadow-inner">
                          <svg className="w-3.5 h-3.5 text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                          </svg>
                          Sep 2025 – Apr 2026
                        </span>
                      </div>
                    </div>

                    {/* Achievements List */}
                    <ul className="mt-5 space-y-3 text-xs sm:text-sm text-slate-300 leading-relaxed">
                      <li className="flex items-start gap-3">
                        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-purple-500/10 text-purple-400 text-xs font-bold mt-0.5 border border-purple-500/20">
                          ✓
                        </span>
                        <span>Worked on real-time web applications using <strong>Laravel</strong> and <strong>MySQL</strong>.</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-purple-500/10 text-purple-400 text-xs font-bold mt-0.5 border border-purple-500/20">
                          ✓
                        </span>
                        <span>Developed, tested, and trained to maintain backend functionality and RESTful APIs for client projects.</span>
                      </li>
                    </ul>

                    {/* Technology Tags */}
                    <div className="mt-6 pt-4 border-t border-slate-800/60 flex flex-wrap items-center gap-2">
                      <span className="text-xs font-semibold text-slate-400 mr-1 uppercase tracking-wider">Tech Used:</span>
                      {['Laravel', 'MySQL', 'RESTful APIs', 'Backend Development', 'Real-time Web Apps'].map((tag) => (
                        <span key={tag} className="rounded-xl border border-slate-800 bg-slate-900/90 px-3 py-1 text-xs font-medium text-slate-300 transition-colors group-hover:border-purple-500/30 group-hover:text-purple-200">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>

              </div>
            </section>



            {/* Education Section */}
            <section id="education" className="scroll-mt-28 rounded-2xl sm:rounded-[2.5rem] border border-slate-800/80 bg-slate-900/60 p-4 sm:p-10 lg:p-12 shadow-2xl shadow-slate-950/20 backdrop-blur-xl transition-all duration-300 hover:border-slate-700/80">
              <div className="flex flex-col gap-3">
                <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3.5 py-1 text-xs font-semibold text-cyan-300 w-fit">
                  <span>🎓</span> Academic Journey
                </div>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                  Education & <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Qualifications</span>
                </h2>
              </div>

              <div className="mt-8 relative pl-4 sm:pl-6 border-l-2 border-cyan-500/30 space-y-8">
                {/* Education Card */}
                <div className="relative group">
                  {/* Timeline Bullet Dot */}
                  <div className="absolute -left-[23px] sm:-left-[31px] top-1.5 h-4 w-4 rounded-full border-2 border-cyan-400 bg-slate-950 shadow-[0_0_10px_rgba(56,189,248,0.5)] group-hover:bg-cyan-400 transition-colors duration-300"></div>

                  <div className="rounded-2xl sm:rounded-3xl border border-slate-800/80 bg-slate-950/80 p-4 sm:p-8 shadow-xl backdrop-blur-md transition-all duration-300 group-hover:border-cyan-500/40 group-hover:shadow-cyan-500/10">
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-4">
                      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-4">
                        {/* Official College Logo Badge */}
                        <div className="flex h-14 w-14 sm:h-20 sm:w-20 items-center justify-center rounded-2xl border border-cyan-500/30 bg-white p-2 shadow-lg shadow-cyan-500/10 transition-transform duration-300 group-hover:scale-105 shrink-0">
                          <img src="./sutex_college_logo.png" alt="Sutex Bank College Logo" className="max-h-full max-w-full object-contain rounded-xl" />
                        </div>
                        <div>
                          <span className="inline-block rounded-full bg-cyan-500/10 border border-cyan-500/30 px-3 py-0.5 text-xs font-bold text-cyan-300 mb-1.5">
                            Bachelor Degree
                          </span>
                          <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">Bachelor of Computer Application (BCA)</h3>
                          <p className="mt-1 text-xs sm:text-base text-cyan-400 font-medium">Sutex Bank College Of Computer Application & Science</p>
                        </div>
                      </div>

                      <div className="rounded-2xl bg-gradient-to-br from-cyan-500/20 via-blue-500/15 to-transparent border border-cyan-500/40 px-4 sm:px-5 py-2.5 sm:py-3 text-center shadow-lg shadow-cyan-500/10 w-fit shrink-0">
                        <p className="text-[10px] text-slate-400 uppercase tracking-[0.25em] font-semibold">CGPA Score</p>
                        <p className="text-2xl sm:text-3xl font-black text-cyan-300">8.6 +</p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5 sm:gap-4 text-xs sm:text-sm text-slate-400 border-t border-slate-800/80 pt-4 mt-4 sm:mt-6">
                      <div className="flex items-center gap-2 rounded-full bg-slate-900 px-3.5 py-1.5 border border-slate-800">
                        <span>📅</span>
                        <span className="text-slate-300 font-medium">2023 – 2026</span>
                      </div>
                      <div className="flex items-center gap-2 rounded-full bg-slate-900 px-3.5 py-1.5 border border-slate-800">
                        <span>📍</span>
                        <span className="text-slate-300 font-medium">Surat, Gujarat, India</span>
                      </div>
                    </div>

                  </div>
                </div>
              </div>
            </section>

            {/* Projects Section */}
            <section id="projects" className="scroll-mt-28 rounded-2xl sm:rounded-[2.5rem] border border-slate-800/80 bg-slate-900/60 p-4 sm:p-10 lg:p-12 shadow-2xl shadow-slate-950/20 backdrop-blur-xl transition-all duration-300 hover:border-slate-700/80">
              {/* Header */}
              <div className="flex flex-col gap-3">
                <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3.5 py-1 text-xs font-semibold text-cyan-300 w-fit shadow-sm">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-400"></span>
                  </span>
                  Featured Work
                </div>
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                  <div>
                    <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                      Featured <span className="bg-gradient-to-r from-cyan-400 via-sky-300 to-blue-500 bg-clip-text text-transparent">Projects & Solutions</span>
                    </h2>
                    <p className="mt-2 text-sm text-slate-400 max-w-2xl">
                      Real-world online stores, booking marketplaces, and visitor platforms built to be fast, reliable, and easy for anyone to use.
                    </p>
                  </div>
                </div>
              </div>

              {/* Uniform Projects Grid */}
              <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">

                {/* Project 1: SPENCART E-COMMERCE PLATFORM */}
                <article className="group relative overflow-hidden rounded-2xl sm:rounded-[2.5rem] border border-slate-800/90 bg-slate-950/80 p-4 sm:p-8 shadow-xl backdrop-blur-md transition-all duration-500 hover:border-cyan-500/50 hover:shadow-2xl hover:shadow-cyan-500/15 hover:-translate-y-1.5 flex flex-col justify-between">
                  <div className="space-y-5">
                    <div className="flex items-center justify-between">
                      <span className="rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3.5 py-1 text-xs font-bold text-cyan-300">
                        Online Shopping Platform
                      </span>
                      <span className="text-2xl">🛒</span>
                    </div>

                    <div>
                      <h3 className="text-xl sm:text-2xl font-bold text-white group-hover:text-cyan-300 transition-colors">
                        Spencart E-Commerce Platform
                      </h3>
                      <p className="mt-2 text-xs sm:text-sm text-slate-300 leading-relaxed">
                        A complete online shopping platform built for both wholesale business buyers and everyday retail customers, paired with an all-in-one store management dashboard.
                      </p>
                    </div>

                    <ul className="space-y-2.5 text-xs text-slate-300">
                      <li className="flex items-start gap-2.5">
                        <span className="text-cyan-400 mt-0.5 font-bold">▹</span>
                        <span><strong>Retail &amp; Wholesale Storefronts:</strong> Supports both individual shoppers (B2C) and bulk business orders (B2B) in one system.</span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <span className="text-cyan-400 mt-0.5 font-bold">▹</span>
                        <span><strong>Fast Product &amp; Order Flow:</strong> Smooth browsing, cart updates, and reliable checkout connected to a fast backend engine.</span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <span className="text-cyan-400 mt-0.5 font-bold">▹</span>
                        <span><strong>Easy Admin Control Panel:</strong> Store owners can manage products, customer accounts, orders, and store modules from one dashboard.</span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <span className="text-cyan-400 mt-0.5 font-bold">▹</span>
                        <span><strong>Speed &amp; Reliability Upgrades:</strong> Added new store features, fixed issues, and improved page loading speed.</span>
                      </li>
                    </ul>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-800/80 flex flex-wrap gap-2">
                    {['Laravel', 'PHP', 'MySQL', 'RESTful APIs', 'B2B/B2C Stores', 'Admin Panel'].map((tech) => (
                      <span key={tech} className="rounded-xl border border-slate-800 bg-slate-900 px-3 py-1 text-xs font-medium text-cyan-300">
                        {tech}
                      </span>
                    ))}
                  </div>
                </article>

                {/* Project 2: HIRECHEF MARKETPLACE PLATFORM */}
                <article className="group relative overflow-hidden rounded-2xl sm:rounded-[2.5rem] border border-slate-800/90 bg-slate-950/80 p-4 sm:p-8 shadow-xl backdrop-blur-md transition-all duration-500 hover:border-purple-500/50 hover:shadow-2xl hover:shadow-purple-500/15 hover:-translate-y-1.5 flex flex-col justify-between">
                  <div className="space-y-5">
                    <div className="flex items-center justify-between">
                      <span className="rounded-full border border-purple-500/30 bg-purple-500/10 px-3.5 py-1 text-xs font-bold text-purple-300">
                        Chef Booking Marketplace
                      </span>
                      <span className="text-2xl">👨‍🍳</span>
                    </div>

                    <div>
                      <h3 className="text-xl sm:text-2xl font-bold text-white group-hover:text-purple-300 transition-colors">
                        HireChef Marketplace Platform
                      </h3>
                      <p className="mt-2 text-xs sm:text-sm text-slate-300 leading-relaxed">
                        An online marketplace where families and event hosts can easily browse, book, and pay professional chefs for home parties and private events—with 24/7 AI chat support.
                      </p>
                    </div>

                    <ul className="space-y-2.5 text-xs text-slate-300">
                      <li className="flex items-start gap-2.5">
                        <span className="text-purple-400 mt-0.5 font-bold">▹</span>
                        <span><strong>Separate Portals for Everyone:</strong> Dedicated login &amp; dashboards for <strong>Customers</strong>, <strong>Chefs</strong>, and <strong>Admins</strong>.</span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <span className="text-purple-400 mt-0.5 font-bold">▹</span>
                        <span><strong>Verified Chef Profiles:</strong> Hosts can view chef cuisines, pricing, reviews, and available dates before booking.</span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <span className="text-purple-400 mt-0.5 font-bold">▹</span>
                        <span><strong>Safe Online Payments:</strong> Powered by <strong>Stripe</strong> to handle booking deposits, remaining balances, and automatic refunds.</span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <span className="text-purple-400 mt-0.5 font-bold">▹</span>
                        <span><strong>24/7 Smart Chat Helper:</strong> Built-in AI assistant that helps visitors choose chefs and answers booking questions instantly.</span>
                      </li>
                    </ul>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-800/80 flex flex-wrap gap-2">
                    {['Laravel', 'PHP', 'MySQL', 'Stripe Payments', 'Flowise AI', 'Role Auth'].map((tech) => (
                      <span key={tech} className="rounded-xl border border-slate-800 bg-slate-900 px-3 py-1 text-xs font-medium text-purple-300">
                        {tech}
                      </span>
                    ))}
                  </div>
                </article>

                {/* Project 3: Akshardham Management System */}
                <article className="group relative overflow-hidden rounded-2xl sm:rounded-[2.5rem] border border-slate-800/90 bg-slate-950/80 p-4 sm:p-8 shadow-xl backdrop-blur-md transition-all duration-500 hover:border-cyan-500/50 hover:shadow-2xl hover:shadow-cyan-500/15 hover:-translate-y-1.5 flex flex-col justify-between">
                  <div className="space-y-5">
                    <div className="flex items-center justify-between">
                      <span className="rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3.5 py-1 text-xs font-bold text-cyan-300">
                        Temple &amp; Visitor Portal
                      </span>
                      <span className="text-2xl">🛕</span>
                    </div>

                    <div>
                      <h3 className="text-xl sm:text-2xl font-bold text-white group-hover:text-cyan-300 transition-colors">
                        Akshardham Management System
                      </h3>
                      <p className="mt-2 text-xs sm:text-sm text-slate-300 leading-relaxed">
                        A visitor-friendly temple management portal that helps devotees check daily crowd status before visiting, buy religious items online, and make donations effortlessly.
                      </p>
                    </div>

                    <ul className="space-y-2.5 text-xs text-slate-300">
                      <li className="flex items-start gap-2.5">
                        <span className="text-cyan-400 mt-0.5 font-bold">▹</span>
                        <span><strong>Daily Crowd Status &amp; Management:</strong> Visitors can check whether the temple is crowded or peaceful on any day to plan a smooth darshan visit.</span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <span className="text-cyan-400 mt-0.5 font-bold">▹</span>
                        <span><strong>Religious &amp; Spiritual Store:</strong> Devotees can browse and purchase religious books, pooja items, and devotional products online.</span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <span className="text-cyan-400 mt-0.5 font-bold">▹</span>
                        <span><strong>Online Donations &amp; Seva:</strong> Simple, transparent donation system allowing supporters to contribute securely from anywhere.</span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <span className="text-cyan-400 mt-0.5 font-bold">▹</span>
                        <span><strong>Clean, Mobile-Friendly Design:</strong> Easy-to-use layout with live updates and secure accounts for both visitors and temple staff.</span>
                      </li>
                    </ul>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-800/80 flex flex-wrap gap-2">
                    {['React.js', 'Node.js', 'Supabase', 'Express.js', 'TypeScript', 'Tailwind CSS'].map((tech) => (
                      <span key={tech} className="rounded-xl border border-slate-800 bg-slate-900 px-3 py-1 text-xs font-medium text-cyan-300">
                        {tech}
                      </span>
                    ))}
                  </div>
                </article>

              </div>
            </section>

            {/* Resume Section */}
            <section id="resume" className="scroll-mt-28 rounded-2xl sm:rounded-[2.5rem] border border-slate-800/80 bg-slate-900/60 p-4 sm:p-10 lg:p-12 shadow-2xl shadow-slate-950/20 backdrop-blur-xl transition-all duration-300 hover:border-slate-700/80">
              <div className="flex flex-col items-center text-center space-y-4">
                <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3.5 py-1 text-xs font-semibold text-cyan-300 w-fit shadow-sm">
                  <span>📄</span> Official Resume & CV
                </div>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                  Download My <span className="bg-gradient-to-r from-cyan-400 via-sky-300 to-blue-500 bg-clip-text text-transparent"> Resume</span>
                </h2>
              </div>

              {/* Resume Model Showcase Card */}
              <div className="mt-10 max-w-2xl mx-auto">
                <div className="group relative overflow-hidden rounded-2xl sm:rounded-[2.5rem] border border-slate-800/90 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 p-5 sm:p-10 shadow-2xl backdrop-blur-md transition-all duration-500 hover:border-cyan-500/50 hover:shadow-cyan-500/20">
                  {/* Subtle Background Glow */}
                  <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-cyan-500/10 blur-[80px] group-hover:bg-cyan-500/20 transition-all duration-500"></div>

                  <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
                    {/* Document Icon Box */}
                    <div className="flex h-15 w-15 sm:h-24 sm:w-24 shrink-0 items-center justify-center rounded-3xl border border-cyan-500/30 bg-gradient-to-b from-cyan-500/20 to-blue-500/10 text-cyan-300 shadow-xl shadow-cyan-500/10 group-hover:scale-105 transition-transform duration-300">
                      <svg className="w-10 h-10 sm:w-12 sm:h-12 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
                      </svg>
                    </div>

                    {/* Resume Info */}
                    <div className="space-y-3 text-center sm:text-left flex-1">
                      <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                        <span className="rounded-full bg-cyan-500/10 border border-cyan-500/30 px-3 py-0.5 text-[11px] font-bold text-cyan-300">
                          PDF Document
                        </span>
                      </div>
                      <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">Riddhi Padsala - Curriculum Vitae</h3>
        
                      {/* Download CTA Button */}
                      <div className="pt-2">
                        <a
                          href="./assets/Riddhi_laravel_developer.pdf"
                          download="Riddhi_laravel_developer.pdf"
                          className="inline-flex w-full sm:w-auto items-center justify-center gap-3 rounded-full bg-gradient-to-r from-cyan-400 via-cyan-500 to-blue-600 px-8 py-3.5 text-sm font-bold text-slate-950 shadow-xl shadow-cyan-500/25 transition-all duration-300 hover:scale-105 hover:shadow-cyan-500/40 active:scale-95"
                        >
                          <svg className="w-4 h-4 text-slate-950" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3" />
                          </svg>
                          <span>Download Resume (PDF)</span>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Contact Section */}
            <section id="contact" className="scroll-mt-28 rounded-2xl sm:rounded-[2.5rem] border border-slate-800/80 bg-slate-900/60 p-4 sm:p-10 lg:p-12 shadow-2xl shadow-slate-950/20 backdrop-blur-xl transition-all duration-300 hover:border-slate-700/80">
              <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:items-start">

                {/* Left Column: Direct Contact Details */}
                <div className="space-y-6">
                  <div className="space-y-3">
                    <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3.5 py-1 text-xs font-semibold text-cyan-300 w-fit">
                      <span>📬</span> Contact Me
                    </div>
                    <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                      Let's Build <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Something Great</span> Together
                    </h2>
                    <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                      Have a project in mind, a job opportunity, or a web application challenge? Feel free to reach out directly or send a message.
                    </p>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    {/* Email Card */}
                    <a href="mailto:riddhipadsala52@gmail.com" className="group rounded-2xl border border-slate-800/90 bg-slate-950/80 p-5 backdrop-blur-md transition-all duration-300 hover:border-cyan-500/40 hover:bg-slate-900/90 hover:-translate-y-1 shadow-lg">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 group-hover:scale-110 transition-transform">
                          ✉️
                        </div>
                        <div>
                          <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Email Me</p>
                          <p className="text-xs sm:text-sm font-semibold text-white truncate max-w-[170px] mt-0.5">riddhipadsala52@gmail.com</p>
                        </div>
                      </div>
                    </a>

                    {/* Phone Card */}
                    <a href="tel:+918490008540" className="group rounded-2xl border border-slate-800/90 bg-slate-950/80 p-5 backdrop-blur-md transition-all duration-300 hover:border-cyan-500/40 hover:bg-slate-900/90 hover:-translate-y-1 shadow-lg">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 group-hover:scale-110 transition-transform">
                          📞
                        </div>
                        <div>
                          <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Phone / WhatsApp</p>
                          <p className="text-xs sm:text-sm font-semibold text-white mt-0.5">+91 84900 08540</p>
                        </div>
                      </div>
                    </a>

                    {/* Location Card */}
                    <div className="group rounded-2xl border border-slate-800/90 bg-slate-950/80 p-5 backdrop-blur-md transition-all duration-300 hover:border-cyan-500/40 hover:bg-slate-900/90 shadow-lg">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400 border border-blue-500/20">
                          📍
                        </div>
                        <div>
                          <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Location</p>
                          <p className="text-xs sm:text-sm font-semibold text-white mt-0.5">Surat, Gujarat, India</p>
                        </div>
                      </div>
                    </div>

                    {/* Availability Card */}
                    <div className="group rounded-2xl border border-slate-800/90 bg-slate-950/80 p-5 backdrop-blur-md transition-all duration-300 hover:border-cyan-500/40 hover:bg-slate-900/90 shadow-lg">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                          🟢
                        </div>
                        <div>
                          <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Status</p>
                          <p className="text-xs sm:text-sm font-semibold text-emerald-400 mt-0.5">Available for Work</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right Column: Interactive Contact Form */}
                <form onSubmit={handleFormSubmit} className="rounded-2xl sm:rounded-3xl border border-slate-800/90 bg-slate-950/90 p-4 sm:p-8 shadow-2xl backdrop-blur-md space-y-4">
                  <div className="border-b border-slate-800 pb-3">
                    <h3 className="text-xl font-bold text-white">Send a Message</h3>
                    <p className="text-xs text-slate-400 mt-1">Fill out the form below and I will get back to you shortly.</p>
                  </div>

                  <div className="space-y-4 pt-2">
                    <div>
                      <label className="text-xs font-semibold text-slate-300 mb-1.5 block">Your Name</label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleFormChange}
                        placeholder="e.g. John Doe"
                        required
                        className="w-full rounded-xl border border-slate-800 bg-slate-900/90 px-4 py-3 text-sm text-slate-100 placeholder-slate-500 transition-all duration-300 focus:border-cyan-400 focus:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-cyan-500/20"
                      />
                    </div>

                    <div>
                      <label className="text-xs font-semibold text-slate-300 mb-1.5 block">Your Email</label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleFormChange}
                        placeholder="e.g. john@example.com"
                        required
                        className="w-full rounded-xl border border-slate-800 bg-slate-900/90 px-4 py-3 text-sm text-slate-100 placeholder-slate-500 transition-all duration-300 focus:border-cyan-400 focus:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-cyan-500/20"
                      />
                    </div>

                    <div>
                      <label className="text-xs font-semibold text-slate-300 mb-1.5 block">Your Message</label>
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleFormChange}
                        placeholder="Tell me about your project or inquiry..."
                        rows={4}
                        required
                        className="w-full rounded-xl border border-slate-800 bg-slate-900/90 px-4 py-3 text-sm text-slate-100 placeholder-slate-500 transition-all duration-300 focus:border-cyan-400 focus:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-cyan-500/20"
                      />
                    </div>

                    <button
                      type="submit"
                      className="group relative inline-flex w-full items-center justify-center gap-2 overflow-hidden rounded-xl bg-gradient-to-r from-cyan-400 via-cyan-500 to-blue-600 px-6 py-3.5 text-sm font-bold text-slate-950 shadow-xl shadow-cyan-500/20 transition-all duration-300 hover:scale-[1.02] hover:shadow-cyan-500/35 active:scale-[0.98]"
                    >
                      <span>Send Message</span>
                      <svg className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M6 12L32 12M12 6l6 6-6 6" />
                      </svg>
                    </button>
                  </div>
                </form>
              </div>
            </section>

            {/* Footer Section */}
            <footer className="mt-6 border-t border-slate-800/80 pt-6 pb-6">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
                {/* Brand Logo & Monogram */}
                <a
                  href="#home"
                  className="group flex items-center gap-2.5 transition-opacity hover:opacity-90"
                >
                  <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-cyan-400 via-blue-500 to-indigo-600 font-black text-slate-950 text-[10px] shadow-sm">
                    RP
                  </div>
                  <span className="font-bold text-slate-200 text-xs group-hover:text-cyan-300 transition-colors">
                    Riddhi Padsala
                  </span>
                </a>

                {/* Copyright Text */}
                <p className="text-center">© 2026 Riddhi Padsala. All rights reserved. Crafted with clean code & modern aesthetics.</p>

                {/* Back to Top Button with Logo Badge */}
                <a
                  href="#home"
                  className="group inline-flex items-center gap-2 rounded-xl border border-slate-800/90 bg-slate-900/90 px-3.5 py-1.5 text-xs font-semibold text-slate-300 shadow-md backdrop-blur-md transition-all duration-300 hover:border-cyan-500/50 hover:bg-slate-850 hover:text-cyan-300 hover:scale-105 active:scale-95"
                >
                  <div className="flex h-5 w-5 items-center justify-center rounded-md bg-cyan-500/10 text-cyan-400 group-hover:bg-cyan-500 group-hover:text-slate-950 transition-all">
                    <svg className="w-3 h-3 transition-transform duration-300 group-hover:-translate-y-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 15.75l7.5-7.5 7.5 7.5" />
                    </svg>
                  </div>
                  <span>Back to Top</span>
                </a>
              </div>
            </footer>
          </main>
        </div>
        <AIAssistantModal />
      </div>
    </>
  )
}

export default App
