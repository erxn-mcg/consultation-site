import React, { useState, useEffect } from 'react';
import { Menu, X, ChevronRight, MapPin, Home, TreePine, GraduationCap, Bus, MessageSquare, Info, FileDown, Download } from 'lucide-react';

const App = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About the Site' },
    { id: 'proposals', label: 'The Proposals' },
    { id: 'downloads', label: 'Downloads' },
    { id: 'feedback', label: 'Have Your Say' }
  ];

  const scrollTo = (id) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
    setIsMenuOpen(false);
    setActiveSection(id);
  };

  const proposals = [
    { 
      icon: Home, 
      title: "[FEATURE 1]", 
      text: "[DESCRIPTION OF HOUSING MIX OR RESIDENTIAL BENEFITS FOR THE AREA].",
      img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1200"
    },
    { 
      icon: TreePine, 
      title: "[FEATURE 2]", 
      text: "[DESCRIPTION OF GREEN SPACES, PARKS, AND BIODIVERSITY INITIATIVES].",
      img: "https://images.unsplash.com/photo-1588880331179-bc9b93a8cb5e?auto=format&fit=crop&q=80&w=1200"
    },
    { 
      icon: GraduationCap, 
      title: "[FEATURE 3]", 
      text: "[DESCRIPTION OF EDUCATIONAL OR COMMUNITY INFRASTRUCTURE CONTRIBUTIONS].",
      img: "https://images.unsplash.com/photo-1523050853064-8521a3930ff4?auto=format&fit=crop&q=80&w=1200"
    },
    { 
      icon: Bus, 
      title: "[FEATURE 4]", 
      text: "[DESCRIPTION OF TRANSPORT LINKS, SUSTAINABLE TRAVEL, AND CONNECTIVITY].",
      img: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&q=80&w=1200"
    }
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 bg-white shadow-md z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20 items-center">
            <div className="flex-shrink-0 flex items-center gap-3">
              <div className="bg-emerald-700 p-2 rounded-lg">
                <Home className="text-white w-6 h-6" />
              </div>
              <span className="font-bold text-xl tracking-tight text-emerald-900 leading-none">
                [PROJECT NAME]<br/>
                <span className="text-sm font-medium text-slate-500 uppercase tracking-widest">[CONSULTATION TYPE]</span>
              </span>
            </div>
            
            <div className="hidden md:flex space-x-8">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => scrollTo(link.id)}
                  className={`text-sm font-semibold transition-colors hover:text-emerald-600 ${
                    activeSection === link.id ? 'text-emerald-700' : 'text-slate-600'
                  }`}
                >
                  {link.label}
                </button>
              ))}
            </div>

            <div className="md:hidden">
              <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="p-2 text-slate-600">
                {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
              </button>
            </div>
          </div>
        </div>

        {isMenuOpen && (
          <div className="md:hidden bg-white border-t border-slate-100 py-4 px-4 space-y-2 shadow-xl">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollTo(link.id)}
                className="block w-full text-left px-4 py-3 text-base font-medium text-slate-700 hover:bg-emerald-50 rounded-lg transition-colors"
              >
                {link.label}
              </button>
            ))}
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="pt-20">
        <div className="relative h-[500px] md:h-[600px] overflow-hidden">
          <div className="absolute inset-0 bg-black/40 z-10" />
          <img 
            src="https://images.unsplash.com/photo-1587132137056-bfbf0166836e?auto=format&fit=crop&q=80&w=2000" 
            alt="Hero Background" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 z-20 flex items-center">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
              <div className="max-w-2xl bg-white/95 backdrop-blur-sm p-8 md:p-12 rounded-2xl shadow-2xl">
                <h1 className="text-3xl md:text-5xl font-extrabold text-slate-900 leading-tight mb-6">
                  [HERO HEADLINE FOR <span className="text-emerald-700">LOCATION</span>]
                </h1>
                <p className="text-lg text-slate-700 mb-8 leading-relaxed">
                  [SUMMARY OF PROPOSAL AND DEVELOPER PARTNERSHIP GOALS FOR THE SPECIFIC SITE RE-DEVELOPMENT].
                </p>
                <div className="flex flex-wrap gap-4">
                  <button onClick={() => scrollTo('proposals')} className="bg-emerald-700 text-white px-8 py-3 rounded-full font-bold hover:bg-emerald-800 transition-all flex items-center gap-2">
                    View Proposals <ChevronRight size={20} />
                  </button>
                  <button onClick={() => scrollTo('feedback')} className="bg-white border-2 border-emerald-700 text-emerald-700 px-8 py-3 rounded-full font-bold hover:bg-emerald-50 transition-all">
                    Have Your Say
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Intro Stats */}
      <section className="py-12 bg-emerald-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="p-4">
              <div className="text-4xl font-bold mb-2">[KEY FIGURE 1]</div>
              <div className="text-emerald-200 uppercase tracking-widest text-sm font-semibold">[STAT LABEL 1]</div>
            </div>
            <div className="p-4 border-y md:border-y-0 md:border-x border-emerald-800">
              <div className="text-4xl font-bold mb-2">[KEY FIGURE 2]</div>
              <div className="text-emerald-200 uppercase tracking-widest text-sm font-semibold">[STAT LABEL 2]</div>
            </div>
            <div className="p-4">
              <div className="text-4xl font-bold mb-2">[KEY FIGURE 3]</div>
              <div className="text-emerald-200 uppercase tracking-widest text-sm font-semibold">[STAT LABEL 3]</div>
            </div>
          </div>
        </div>
      </section>

      {/* About the Site */}
      <section id="about" className="py-20 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl font-bold text-slate-900 mb-6">About the site</h2>
              <div className="space-y-4 text-slate-600 leading-relaxed">
                <p>[DETAILED DESCRIPTION OF THE SITE LOCATION, CURRENT USE, AND HISTORICAL CONTEXT IN RELATION TO THE LOCAL PLAN].</p>
                <p>[INFORMATION REGARDING THE PROJECT TIMELINE AND WHY THIS SITE WAS SELECTED FOR PROPOSED DEVELOPMENT].</p>
                <div className="bg-slate-50 p-6 rounded-xl border-l-4 border-emerald-600 mt-8 shadow-sm">
                  <h4 className="font-bold text-slate-900 mb-2 flex items-center gap-2">
                    <Info className="text-emerald-600" size={20} /> Current Status
                  </h4>
                  <p className="text-sm">[SPECIFIC UPDATE REGARDING PLANNING STAGE AND CONSULTATION WINDOW DATES].</p>
                </div>
              </div>
            </div>
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&q=80&w=1000" 
                alt="Site Visual" 
                className="rounded-2xl shadow-2xl"
              />
              <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-lg max-w-xs hidden md:block border border-slate-100">
                <p className="text-emerald-800 font-bold italic">"[QUOTE FROM DEVELOPER OR VISION STATEMENT REGARDING LOCAL BENEFITS]."</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* The Proposals Section (Stacked/Overlapping Design) */}
      <section id="proposals" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-24">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Our Vision</h2>
            <p className="text-slate-500 max-w-2xl mx-auto">[BROADER VISION STATEMENT EXPLAINING THE PILLARS OF THE PROPOSED DEVELOPMENT].</p>
          </div>

          <div className="space-y-32">
            {proposals.map((item, index) => (
              <div 
                key={index} 
                className={`flex flex-col ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} items-center gap-12 lg:gap-0 relative`}
              >
                <div className="w-full lg:w-3/5 overflow-hidden rounded-3xl shadow-2xl z-0">
                  <img 
                    src={item.img} 
                    alt={item.title} 
                    className="w-full h-[400px] object-cover hover:scale-105 transition-transform duration-700" 
                  />
                </div>

                <div 
                  className={`w-full lg:w-2/5 p-8 md:p-12 bg-white rounded-3xl shadow-xl z-10 border border-slate-100
                    ${index % 2 === 0 
                      ? 'lg:-ml-20' 
                      : 'lg:-mr-20'
                    }
                  `}
                >
                  <div className="bg-emerald-50 text-emerald-700 w-14 h-14 rounded-2xl flex items-center justify-center mb-6">
                    <item.icon size={28} />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-4 tracking-tight">{item.title}</h3>
                  <p className="text-slate-600 leading-relaxed">
                    {item.text}
                  </p>
                  <div className="mt-8 pt-8 border-t border-slate-100">
                    <button className="text-emerald-700 font-bold flex items-center gap-2 group hover:gap-3 transition-all">
                      Learn more about this <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Downloads & Brochure Section */}
      <section id="downloads" className="py-24 bg-slate-100 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-emerald-600 to-teal-500 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
              <div className="relative bg-white p-4 rounded-2xl shadow-xl overflow-hidden aspect-[4/3]">
                <img 
                  src="https://images.unsplash.com/photo-1586281380349-632531db7ed4?auto=format&fit=crop&q=80&w=1200" 
                  alt="Brochure Preview" 
                  className="w-full h-full object-cover rounded-lg"
                />
                <div className="absolute inset-0 bg-slate-900/10 flex items-center justify-center group-hover:bg-slate-900/20 transition-colors">
                    <div className="bg-white/90 backdrop-blur p-4 rounded-full shadow-lg">
                        <FileDown className="text-emerald-700 w-10 h-10" />
                    </div>
                </div>
              </div>
            </div>
            
            <div className="flex flex-col justify-center">
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">Project Brochure</h2>
              <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                [DOWNLOAD THE FULL PROJECT BROCHURE TO REVIEW DETAILED PLANS, ENVIRONMENTAL STUDIES, AND COMMUNITY BENEFIT REPORTS IN FULL RESOLUTION].
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a 
                  href="#" 
                  className="flex items-center justify-center gap-3 bg-emerald-700 text-white px-8 py-4 rounded-xl font-bold hover:bg-emerald-800 transition-all shadow-lg"
                >
                  <Download size={20} /> [DOWNLOAD BROCHURE (PDF)]
                </a>
                <button 
                  onClick={() => scrollTo('feedback')}
                  className="flex items-center justify-center gap-3 bg-white text-slate-700 border border-slate-200 px-8 py-4 rounded-xl font-bold hover:bg-slate-50 transition-all shadow-sm"
                >
                  Ask a Question
                </button>
              </div>
              <p className="mt-6 text-sm text-slate-500">
                [FILE SIZE AND ACCESSIBILITY NOTES FOR DOWNLOADABLE CONTENT].
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-20">
             <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex items-center justify-between group cursor-pointer hover:border-emerald-300 transition-colors">
                <div className="flex items-center gap-4">
                    <div className="bg-emerald-50 p-3 rounded-lg text-emerald-700"><FileDown size={24} /></div>
                    <div>
                        <h4 className="font-bold text-slate-900">[DOCUMENT TITLE 1]</h4>
                        <p className="text-xs text-slate-500">[FILE INFO]</p>
                    </div>
                </div>
                <ChevronRight className="text-slate-300 group-hover:text-emerald-500" />
             </div>
             <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex items-center justify-between group cursor-pointer hover:border-emerald-300 transition-colors">
                <div className="flex items-center gap-4">
                    <div className="bg-emerald-50 p-3 rounded-lg text-emerald-700"><FileDown size={24} /></div>
                    <div>
                        <h4 className="font-bold text-slate-900">[DOCUMENT TITLE 2]</h4>
                        <p className="text-xs text-slate-500">[FILE INFO]</p>
                    </div>
                </div>
                <ChevronRight className="text-slate-300 group-hover:text-emerald-500" />
             </div>
          </div>
        </div>
      </section>

      {/* Feedback Section (Connected to Google Forms) */}
      <section id="feedback" className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-emerald-50 p-10 md:p-16 rounded-[3rem] shadow-2xl border border-emerald-100">
            <MessageSquare className="w-16 h-16 text-emerald-600 mx-auto mb-6" />
            <h2 className="text-3xl font-bold text-slate-900 mb-6">Have Your Say</h2>
            <p className="text-lg text-slate-600 mb-10">
              [INVITATION TO PROVIDE FEEDBACK AND HOW IT WILL BE USED TO SHAPE THE PROJECT].
            </p>
            
            {/* INSTRUCTIONS FOR GOOGLE FORMS:
                1. Create a Google Form.
                2. Get the <form action="..."> URL from the source code (ends in /formResponse).
                3. Inspect each input and get the 'name' attribute (e.g. entry.12345678).
                4. Replace [GOOGLE_FORM_POST_URL] and entry IDs below.
            */}
            <form 
              action="https://docs.google.com/forms/d/e/1FAIpQLSffNUB9Aby-RVic5WYUjIlxeBjRqgd-6715r6ZSo2xWaGyF9w/formResponse" 
              method="POST"
              target="_blank"
              className="space-y-4 text-left max-w-2xl mx-auto"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-1">Full Name</label>
                  <input 
                    name="entry.1685029117"
                    type="text" 
                    required
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 outline-none" 
                    placeholder="[NAME]" 
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-1">Email Address</label>
                  <input 
                    name="entry.1489086307"
                    type="email" 
                    required
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 outline-none" 
                    placeholder="[EMAIL]" 
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1">Your Comments</label>
                <textarea 
                  name="entry.643286350"
                  rows="4" 
                  required
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 outline-none" 
                  placeholder="[FEEDBACK PROMPT]"
                ></textarea>
              </div>
              <button 
                type="submit" 
                className="w-full bg-emerald-700 text-white font-bold py-4 rounded-xl hover:bg-emerald-800 transition-colors shadow-lg flex items-center justify-center gap-2"
              >
                [SUBMIT BUTTON TEXT]
              </button>
            </form>
            <p className="text-xs text-slate-400 mt-6 italic">
              [GDPR AND DATA PRIVACY DISCLOSURE STATEMENT].
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-300 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
            <div>
              <h4 className="text-white font-bold text-lg mb-4">[ORGANISATION NAME]</h4>
              <p className="text-sm leading-relaxed">
                [BRIEF MISSION STATEMENT OR COMPANY ADDRESS INFORMATION].
              </p>
            </div>
            <div>
              <h4 className="text-white font-bold text-lg mb-4">Quick Links</h4>
              <ul className="text-sm space-y-2">
                <li><button onClick={() => scrollTo('home')} className="hover:text-emerald-400">Home</button></li>
                <li><button onClick={() => scrollTo('about')} className="hover:text-emerald-400">About the Site</button></li>
                <li><button onClick={() => scrollTo('proposals')} className="hover:text-emerald-400">The Proposals</button></li>
                <li><button onClick={() => scrollTo('feedback')} className="hover:text-emerald-400">Feedback Form</button></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold text-lg mb-4">Contact</h4>
              <p className="text-sm flex items-center gap-2 mb-2">
                <MapPin size={16} className="text-emerald-500" /> [OFFICE LOCATION]
              </p>
              <div className="flex gap-4 mt-6">
                <div className="bg-slate-800 p-2 rounded hover:bg-emerald-600 cursor-pointer transition-colors">
                  <div className="w-5 h-5 border-2 border-current rounded-full" />
                </div>
                <div className="bg-slate-800 p-2 rounded hover:bg-emerald-600 cursor-pointer transition-colors">
                  <div className="w-5 h-5 border-2 border-current" />
                </div>
              </div>
            </div>
          </div>
          <div className="pt-8 border-t border-slate-800 text-xs flex flex-col md:flex-row justify-between gap-4">
            <p>&copy; 2026 [COMPANY NAME]. All rights reserved.</p>
            <div className="flex gap-6">
              <button className="hover:text-white">Privacy Policy</button>
              <button className="hover:text-white">Cookie Policy</button>
              <button className="hover:text-white">Accessibility</button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;