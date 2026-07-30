"use client";

import { motion } from "motion/react"
import { useState } from "react"

export default function Page() {
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", message: "" })

  const services = [
    { num: "01", title: "Residential Construction", desc: "Custom homes and renovations with meticulous attention to detail and quality craftsmanship." },
    { num: "02", title: "Commercial Building", desc: "Office buildings, retail spaces, and mixed-use developments delivered on time and on budget." },
    { num: "03", title: "Renovations & Additions", desc: "Transform existing spaces with expert design and construction services for residential and commercial properties." },
    { num: "04", title: "Project Management", desc: "End-to-end project coordination ensuring seamless execution from concept to completion." }
  ]

  const projects = [
    { title: "Yorkville Luxury Residences", type: "Residential", year: "2024", img: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&h=600&fit=crop" },
    { title: "King Street Commercial Tower", type: "Commercial", year: "2023", img: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&h=600&fit=crop" },
    { title: "The Annex Modern Estate", type: "Residential", year: "2023", img: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&h=600&fit=crop" },
    { title: "Liberty Village Lofts", type: "Mixed-Use", year: "2024", img: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&h=600&fit=crop" }
  ]

  const stats = [
    { value: "25+", label: "Years Experience" },
    { value: "200+", label: "Projects Completed" },
    { value: "100%", label: "Client Satisfaction" }
  ]

  return (
    <div className="bg-stone-50 text-stone-900 font-body">
      
      {/* Header */}
      <header className="fixed top-0 w-full bg-stone-50/80 backdrop-blur-md z-50 border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="font-display text-xl tracking-tight">HAMID CONSTRUCTION</div>
          <nav className="hidden md:flex gap-8 text-sm">
            <a href="#services" className="hover:text-amber-700 transition">Services</a>
            <a href="#about" className="hover:text-amber-700 transition">About</a>
            <a href="#projects" className="hover:text-amber-700 transition">Projects</a>
            <a href="#contact" className="hover:text-amber-700 transition">Contact</a>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
        <div className="absolute inset-0 opacity-5 font-display text-[18rem] flex items-center justify-center select-none pointer-events-none">HC</div>
        <div className="max-w-7xl mx-auto px-6 py-20 relative z-10">
          <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <div className="text-xs uppercase tracking-[0.2em] text-amber-700 mb-6">Toronto's Premier Builder</div>
            <h1 className="font-display text-6xl sm:text-7xl lg:text-8xl leading-[0.95] tracking-tight mb-8 max-w-4xl">
              Building Excellence<br />Across Toronto
            </h1>
            <p className="text-lg sm:text-xl text-stone-600 max-w-2xl mb-12 leading-relaxed">
              Specialized construction services for residential and commercial projects. Delivering precision, quality, and integrity since 1999.
            </p>
            <div className="flex flex-wrap gap-4">
              <a href="#contact" className="bg-amber-700 text-white px-8 py-4 rounded-full font-medium hover:bg-amber-800 transition">Start Your Project</a>
              <a href="#projects" className="border-2 border-stone-900 text-stone-900 px-8 py-4 rounded-full font-medium hover:bg-stone-900 hover:text-white transition">View Our Work</a>
            </div>
          </motion.div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-amber-700 to-transparent"></div>
      </section>

      {/* Marquee */}
      <div className="bg-stone-900 text-white py-4 overflow-hidden border-y border-stone-800">
        <div className="flex animate-marquee whitespace-nowrap">
          {[...Array(2)].map((_, i) => (
            <div key={i} className="flex items-center font-display text-sm tracking-[0.2em] uppercase">
              <span className="mx-8">Custom Homes</span>
              <span className="text-amber-600">✦</span>
              <span className="mx-8">Commercial Buildings</span>
              <span className="text-amber-600">✦</span>
              <span className="mx-8">Renovations</span>
              <span className="text-amber-600">✦</span>
              <span className="mx-8">Project Management</span>
              <span className="text-amber-600">✦</span>
            </div>
          ))}
        </div>
      </div>

      {/* Services */}
      <section id="services" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.6 }}>
            <div className="text-xs uppercase tracking-[0.2em] text-amber-700 mb-4">What We Do</div>
            <h2 className="font-display text-5xl lg:text-6xl tracking-tight mb-16">Our Services</h2>
          </motion.div>
          <div className="grid md:grid-cols-2 gap-8">
            {services.map((service, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.6, delay: i * 0.08 }} whileHover={{ y: -4 }} className="border border-stone-200 p-8 bg-stone-50 transition-shadow hover:shadow-lg">
                <div className="font-display text-5xl text-amber-700 opacity-30 mb-4">{service.num}</div>
                <h3 className="font-display text-2xl mb-3 tracking-tight">{service.title}</h3>
                <p className="text-stone-600 leading-relaxed">{service.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="py-24 bg-stone-900 text-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.6 }} className="lg:col-span-7">
              <div className="text-xs uppercase tracking-[0.2em] text-amber-600 mb-4">Our Story</div>
              <h2 className="font-display text-4xl lg:text-5xl tracking-tight mb-6 leading-tight">25 Years of Building Trust in Toronto</h2>
              <p className="text-stone-300 leading-relaxed mb-6">
                Founded in 1999 by Hamid Rezaei, Hamid Construction has grown from a small residential contractor to one of Toronto's most trusted names in construction. Our commitment to quality craftsmanship and client satisfaction has remained unwavering.
              </p>
              <p className="text-stone-300 leading-relaxed">
                We combine traditional building expertise with modern techniques and materials, ensuring every project meets the highest standards of excellence. Our team of skilled professionals brings decades of combined experience to every job.
              </p>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.6, delay: 0.2 }} className="lg:col-span-5 space-y-6">
              {stats.map((stat, i) => (
                <div key={i} className="border-l-2 border-amber-600 pl-6">
                  <div className="font-display text-5xl tracking-tight mb-2">{stat.value}</div>
                  <div className="text-stone-400 text-sm uppercase tracking-wider">{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="py-24 bg-stone-50">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.6 }}>
            <div className="text-xs uppercase tracking-[0.2em] text-amber-700 mb-4">Our Work</div>
            <h2 className="font-display text-5xl lg:text-6xl tracking-tight mb-16">Featured Projects</h2>
          </motion.div>
          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.6, delay: i * 0.08 }} whileHover={{ y: -4 }} className="group cursor-pointer">
                <div className="overflow-hidden mb-4 bg-stone-200 aspect-[4/3]">
                  <img src={project.img} alt={project.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                </div>
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-display text-2xl tracking-tight">{project.title}</h3>
                  <span className="text-stone-500 text-sm">{project.year}</span>
                </div>
                <div className="text-sm text-amber-700 uppercase tracking-wider">{project.type}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-12 gap-12">
            <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.6 }} className="lg:col-span-5">
              <div className="text-xs uppercase tracking-[0.2em] text-amber-700 mb-4">Get in Touch</div>
              <h2 className="font-display text-4xl lg:text-5xl tracking-tight mb-6 leading-tight">Let's Build Together</h2>
              <p className="text-stone-600 mb-8 leading-relaxed">Ready to start your construction project? Contact us for a consultation and free quote.</p>
              <div className="space-y-4 text-stone-600">
                <div><span className="font-medium text-stone-900">Phone:</span> (416) 555-2847</div>
                <div><span className="font-medium text-stone-900">Email:</span> info@hamidconstruction.ca</div>
                <div><span className="font-medium text-stone-900">Office:</span> 2450 Victoria Park Ave, Toronto, ON M2J 4A2</div>
              </div>
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.6, delay: 0.2 }} className="lg:col-span-7">
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="grid sm:grid-cols-2 gap-6">
                  <input type="text" placeholder="Full Name" className="border border-stone-300 px-4 py-3 w-full focus:outline-none focus:border-amber-700 transition" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} />
                  <input type="email" placeholder="Email Address" className="border border-stone-300 px-4 py-3 w-full focus:outline-none focus:border-amber-700 transition" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} />
                </div>
                <input type="tel" placeholder="Phone Number" className="border border-stone-300 px-4 py-3 w-full focus:outline-none focus:border-amber-700 transition" value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})} />
                <textarea placeholder="Project Details" rows={6} className="border border-stone-300 px-4 py-3 w-full focus:outline-none focus:border-amber-700 transition resize-none" value={formData.message} onChange={(e) => setFormData({...formData, message: e.target.value})}></textarea>
                <button type="submit" className="bg-amber-700 text-white px-8 py-4 rounded-full font-medium hover:bg-amber-800 transition w-full sm:w-auto">Send Message</button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-stone-900 text-stone-400 py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <div className="font-display text-white text-xl mb-4 tracking-tight">HAMID CONSTRUCTION</div>
              <p className="text-sm leading-relaxed">Building excellence across Toronto since 1999. Licensed and insured.</p>
            </div>
            <div>
              <div className="font-medium text-white mb-3 text-sm uppercase tracking-wider">Services</div>
              <div className="space-y-2 text-sm">
                <div>Residential Construction</div>
                <div>Commercial Building</div>
                <div>Renovations & Additions</div>
                <div>Project Management</div>
              </div>
            </div>
            <div>
              <div className="font-medium text-white mb-3 text-sm uppercase tracking-wider">Contact</div>
              <div className="space-y-2 text-sm">
                <div>(416) 555-2847</div>
                <div>info@hamidconstruction.ca</div>
                <div>2450 Victoria Park Ave<br/>Toronto, ON M2J 4A2</div>
              </div>
            </div>
          </div>
          <div className="border-t border-stone-800 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs">
            <div>© 2024 Hamid Construction. All rights reserved.</div>
            <a href="https://bysepehr.dev" target="_blank" rel="noopener" className="text-stone-600 hover:text-stone-400 transition">Built with Sepehr's AI Studio ✦</a>
          </div>
        </div>
      </footer>
    </div>
  )
}