"use client"
import React, { useState } from "react"

const Page: React.FC = () => {
  const [page, setPage] = useState<"home" | "about" | "contact">("home")

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 to-white text-gray-800 font-sans flex flex-col">
      {/* Navbar */}
      <header className="bg-gray-900 fixed top-0 w-full z-10 shadow-md">
        <nav className="flex justify-center gap-10 p-5 font-semibold text-lg text-gray-300">
          <button onClick={() => setPage("home")} className={`${page==="home" ? "text-white border-b-2 border-white" : ""} hover:text-white`}>Home</button>
          <button onClick={() => setPage("about")} className={`${page==="about" ? "text-white border-b-2 border-white" : ""} hover:text-white`}>About</button>
          <button onClick={() => setPage("contact")} className={`${page==="contact" ? "text-white border-b-2 border-white" : ""} hover:text-white`}>Contact</button>
        </nav>
      </header>

      <main className="pt-32 px-6 flex-1">
        {/* HOME */}
        {page==="home" && (
          <section className="text-center max-w-6xl mx-auto space-y-10">
            <h1 className="text-6xl font-extrabold text-gray-900">Abdul Rehman – Corporate Solutions</h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Delivering enterprise-grade, secure, and scalable business solutions using modern technologies.
            </p>
            <img src="https://images.unsplash.com/photo-1551836022-deb4988cc6c0?auto=format&fit=crop&w=1400&q=80" alt="Corporate workspace" className="rounded-2xl shadow-2xl mx-auto w-72 max-w-4xl"/>
            
            {/* Features */}
            <div className="grid md:grid-cols-3 gap-6 mt-12">
              <div className="p-6 bg-gray-200 rounded-xl shadow hover:scale-105 transition">
                <h3 className="text-2xl font-bold text-gray-900">🏢 Enterprise Ready</h3>
                <p className="text-gray-600 mt-2">Solutions designed to meet corporate and large-scale needs.</p>
              </div>
              <div className="p-6 bg-gray-200 rounded-xl shadow hover:scale-105 transition">
                <h3 className="text-2xl font-bold text-gray-900">🔒 Secure</h3>
                <p className="text-gray-600 mt-2">Strong security practices embedded into every project.</p>
              </div>
              <div className="p-6 bg-gray-200 rounded-xl shadow hover:scale-105 transition">
                <h3 className="text-2xl font-bold text-gray-900">📈 Scalable</h3>
                <p className="text-gray-600 mt-2">Grow your business with applications that scale with you.</p>
              </div>
            </div>
          </section>
        )}

        {/* ABOUT */}
        {page==="about" && (
          <section className="text-center max-w-5xl mx-auto space-y-8">
            <h2 className="text-5xl font-bold text-gray-900">About Abdul Rehman</h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              I specialize in creating professional business websites and applications for enterprises.  
              My solutions are focused on **security, scalability, and performance**.
            </p>
            <div className="grid md:grid-cols-2 gap-8 mt-10">
              <div className="p-6 bg-gray-200 rounded-xl shadow">
                <h3 className="text-2xl font-semibold text-gray-900">💡 Skills</h3>
                <ul className="text-gray-600 mt-3 space-y-2">
                  <li>Enterprise Web Development</li>
                  <li>Next.js, React, TypeScript</li>
                  <li>Corporate UI/UX</li>
                  <li>Security Practices</li>
                </ul>
              </div>
              <div className="p-6 bg-gray-200 rounded-xl shadow">
                <h3 className="text-2xl font-semibold text-gray-900">📊 Experience</h3>
                <p className="text-gray-600 mt-3">
                  Delivered multiple enterprise projects across finance, healthcare, and corporate sectors.
                </p>
              </div>
            </div>
          </section>
        )}

        {/* CONTACT */}
        {page==="contact" && (
          <section className="text-center max-w-3xl mx-auto space-y-8">
            <h2 className="text-5xl font-bold text-gray-900">Contact</h2>
            <p className="text-lg text-gray-600">Reach out for corporate inquiries and collaborations.</p>
            <div className="space-y-4">
              <a href="mailto:abdulrehmanbhatti976@gmail.com" className="block text-gray-900 hover:underline text-lg">📧 abdulrehmanbhatti976@gmail.com</a>
              <a href="tel:+923458229007" className="block text-gray-900 hover:underline text-lg">📞 +92 345 8229007</a>
            </div>
            <form className="bg-gray-200 p-6 rounded-xl shadow mt-10 space-y-4">
              <input type="text" placeholder="Your Name" className="w-full p-3 rounded bg-white outline-none"/>
              <input type="email" placeholder="Your Email" className="w-full p-3 rounded bg-white outline-none"/>
              <textarea placeholder="Your Message" rows={4} className="w-full p-3 rounded bg-white outline-none"></textarea>
              <button className="bg-gray-900 text-white px-6 py-3 rounded-lg font-semibold hover:bg-gray-700 transition">Send</button>
            </form>
          </section>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-center py-6 mt-12 text-gray-400 text-sm shadow-inner">
        © {new Date().getFullYear()} Abdul Rehman. All rights reserved.
      </footer>
    </div>
  )
}

export default Page
