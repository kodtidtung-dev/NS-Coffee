"use client";

import React, { useEffect, useState } from "react";
import { Menu as MenuIcon, Moon, Sun, ArrowRight, Mail, Phone, MapPin } from "lucide-react";

export default function CoffeeTimeLanding() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dark, setDark] = useState(false);

  useEffect(() => {
    // Check system preference and saved preference
    const saved = localStorage.getItem("ns-coffee-theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    
    if (saved) {
      setDark(saved === "dark");
    } else {
      setDark(prefersDark);
    }
  }, []);

  useEffect(() => {
    // Apply theme to document
    if (dark) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
    
    // Save to localStorage
    localStorage.setItem("ns-coffee-theme", dark ? "dark" : "light");
  }, [dark]);

  const NavLink = ({ href, children }: { href: string; children: React.ReactNode }) => (
    <a href={href} className="text-sm md:text-base font-medium text-zinc-700 dark:text-zinc-200 hover:opacity-80">
      {children}
    </a>
  );

  const SectionHeader = ({ title, subtitle }: { title: string; subtitle?: string }) => (
    <div className="max-w-2xl">
      <h2 className="text-2xl md:text-4xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-50">{title}</h2>
      {subtitle && (
        <p className="mt-3 text-zinc-600 dark:text-zinc-300 leading-relaxed">{subtitle}</p>
      )}
    </div>
  );

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-50 transition-colors">
        {/* NAVBAR */}
        <header className="sticky top-0 z-50 backdrop-blur supports-[backdrop-filter]:bg-white/60 dark:supports-[backdrop-filter]:bg-zinc-900/60 bg-white/90 dark:bg-zinc-900/90 border-b border-zinc-200 dark:border-zinc-800">
          <div className="mx-auto max-w-7xl px-4 md:px-8">
            <div className="h-16 md:h-20 flex items-center justify-between">
              <a href="#hero" className="flex items-center gap-2">
                <img src="/ns.logowhite.png" alt="NS Logo" className="w-28 h-28" />
              </a>

              <nav className="hidden md:flex items-center gap-8">
                <NavLink href="#hero">Home</NavLink>
                <NavLink href="#about">About</NavLink>
                <NavLink href="#menu">Menu</NavLink>
                <NavLink href="#contact">Contact</NavLink>
              </nav>

              <div className="flex items-center gap-2 md:gap-3">
                <button
                  aria-label="Toggle theme"
                  onClick={() => setDark((d) => !d)}
                  className="inline-flex items-center gap-2 rounded-2xl border border-zinc-300 dark:border-zinc-700 px-3 py-2 text-sm hover:bg-zinc-100 dark:hover:bg-zinc-800 transition"
                >
                  {dark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
                  <span className="hidden sm:inline">{dark ? "Light" : "Dark"} mode</span>
                </button>
                <button
                  className="md:hidden p-2 rounded-2xl border border-zinc-300 dark:border-zinc-700"
                  onClick={() => setMobileOpen((s) => !s)}
                >
                  <MenuIcon className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Mobile menu */}
            {mobileOpen && (
              <div className="md:hidden pb-4 -mt-2">
                <div className="flex flex-col gap-2 p-3 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900">
                  {[
                    { name: "Home", href: "#hero" },
                    { name: "About", href: "#about" },
                    { name: "Menu", href: "#menu" },
                    { name: "Contact", href: "#contact" }
                  ].map((item) => (
                    <a key={item.name} href={item.href} className="px-3 py-2 rounded-xl hover:bg-zinc-100 dark:hover:bg-zinc-800">
                      {item.name}
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>
        </header>

        {/* HERO */}
        <section id="hero" className="relative overflow-hidden">
          <div className="mx-auto max-w-7xl px-4 md:px-8 py-16 md:py-28 grid md:grid-cols-2 gap-10 items-center">
            <div className="relative">
              <div className="aspect-[2/2] rounded-3xl border border-zinc-200 dark:border-zinc-800 overflow-hidden shadow-sm">
                <img src="/ns-store.jpg" alt="NS Store" className="w-full h-full object-cover" />
              </div>
              <div className="absolute -z-10 inset-0 blur-3xl opacity-40 dark:opacity-30" aria-hidden>
                <div className="w-72 h-72 md:w-96 md:h-96 bg-zinc-300/40 dark:bg-zinc-700/30 rounded-full absolute -top-10 -left-10" />
              </div>
            </div>

            <div>
              <p className="text-xs uppercase tracking-widest text-zinc-500 dark:text-zinc-400">Premium Coffee</p>
              <div className="mt-3 flex items-center gap-4">
                <img src="/ns.logowhite.png" alt="NS Logo" className="w-16 h-16 md:w-20 md:h-20" />
                <h1 className="text-4xl md:text-6xl font-black leading-[1.1]">
                  NS Coffee
                </h1>
              </div>
              <p className="mt-3 text-xl md:text-2xl text-zinc-600 dark:text-zinc-300">
                กาแฟคุณภาพ สำหรับทุกเช้าวันใหม่
              </p>
              <p className="mt-5 text-zinc-600 dark:text-zinc-300 max-w-xl">
                เสิร์ฟความสดชื่นด้วยเมล็ดกาแฟคัดพิเศษ รสชาติที่คุณต้องประทับใจ — ดีไซน์มินิมอล โฟกัสประสบการณ์ใช้งานแบบสะอาดตาในธีมขาว/ดำ พร้อมโหมดมืด
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a href="#menu" className="inline-flex items-center gap-2 rounded-2xl px-5 py-3 border border-zinc-900 dark:border-zinc-100 font-semibold hover:translate-y-[1px] transition">
                  ดูเมนู <ArrowRight className="w-4 h-4" />
                </a>
                <a href="#contact" className="inline-flex items-center gap-2 rounded-2xl px-5 py-3 bg-zinc-900 text-white dark:bg-white dark:text-zinc-900 font-semibold hover:translate-y-[1px] transition">
                  ติดต่อเรา
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ABOUT */}
        <section id="about" className="mx-auto max-w-7xl px-4 md:px-8 py-16 md:py-24">
          <div className="grid md:grid-cols-2 gap-12 items-start">
            <SectionHeader
              title="เกี่ยวกับเรา"
              subtitle="NS coffee bar เริ่มต้นจากความรักในกาแฟ เราคัดสรรเมล็ดคุณภาพและชงด้วยความใส่ใจ เพื่อมอบรสชาติที่ดีที่สุดในทุกแก้ว และมีเมล็ดให้เลือกหลากหลายสไตล์"
            />
            <div className="grid sm:grid-cols-3 gap-4">
              {[
                { label: "Ma Family", image: "/mafam.jpg" },
                { label: "Moo peanut", image: "/moo peanut.jpg" },
                { label: "Pink Bourbon", image: "/pinky.jpg" }
              ].map((item) => (
                <div key={item.label} className="rounded-2xl border border-zinc-200 dark:border-zinc-800 p-5 text-center">
                  <div className="mx-auto w- h- rounded-xl overflow-hidden mb-3">
                    <img src={item.image} alt={item.label} className="w-full h-full object-cover" />
                  </div>
                  <p className="font-semibold">{item.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* MENU */}
        <section id="menu" className="mx-auto max-w-7xl px-4 md:px-8 py-16 md:py-24">
          <SectionHeader
            title="เมนูยอดนิยม"
            subtitle="เลือกสไตล์ที่ใช่สำหรับคุณ — ทั้งร้อน เย็น และเมนูซิกเนเจอร์ของร้าน"
          />

          <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { name: "Latte", desc: "นุ่มละมุน กลมกล่อม", image: "/latte.jpg" },
              { name: "Hot Latte", desc: "ร้อน หอม อุ่นใจ", image: "/hot latte.jpg" },
              { name: "Coffee", desc: "กาแฟคลาสสิค", image: "/coffee.jpg" },
              { name: "Lemon", desc: "สดชื่น เปรี้ยวหวาน", image: "/lemon.jpg" },
            ].map((item) => (
              <div key={item.name} className="group rounded-2xl border border-zinc-200 dark:border-zinc-800 overflow-hidden hover:shadow transition">
                <div className="aspect-square overflow-hidden">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                </div>
                <div className="p-5">
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold text-lg">{item.name}</h3>
                    <ArrowRight className="w-4 h-4 opacity-60 group-hover:translate-x-0.5 transition" />
                  </div>
                  <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-300">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="relative mx-auto max-w-7xl px-4 md:px-8 py-16 md:py-24">
          {/* Background Image */}
          <div className="absolute inset-0 rounded-3xl overflow-hidden opacity-10 dark:opacity-50">
            <img src="/nshand.jpg" alt="NS Hand" className="w-full h-full object-cover" />
          </div>
          
          <div className="relative grid lg:grid-cols-2 gap-10">
            <SectionHeader
              title="ติดต่อเรา"
              subtitle="สนใจสั่งทำเว็บไซต์สไตล์มินิมอลธีมขาว/ดำ หรืออยากปรับดีไซน์สำหรับแบรนด์ของคุณ ทักมาได้เลย"
            />

            <form
              onSubmit={(e) => {
                e.preventDefault();
                alert("ส่งแบบฟอร์มตัวอย่างแล้ว (เดโม) – ในโปรดักชันให้เชื่อมต่ออีเมลหรือ API");
              }}
              className="rounded-3xl border border-zinc-200 dark:border-zinc-800 p-6 md:p-8 bg-white dark:bg-zinc-900"
            >
              <div className="grid grid-cols-1 gap-4">
                <input className="rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-950 px-4 py-3 outline-none" placeholder="ชื่อ" />
                <input className="rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-950 px-4 py-3 outline-none" placeholder="อีเมล" type="email" />
                <textarea className="rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-950 px-4 py-3 h-32 outline-none" placeholder="ข้อความ" />
                <button type="submit" className="mt-2 inline-flex items-center gap-2 rounded-2xl px-5 py-3 bg-zinc-900 text-white dark:bg-white dark:text-zinc-900 font-semibold hover:translate-y-[1px] transition">
                  ส่งข้อความ <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              <div className="mt-6 grid sm:grid-cols-3 gap-3 text-sm">
                <div className="flex items-center gap-2"><Mail className="w-4 h-4"/> hello@Nscoffee.dev</div>
                <div className="flex items-center gap-2"><Phone className="w-4 h-4"/> 02-000-0000</div>
                <div className="flex items-center gap-2"><MapPin className="w-4 h-4"/> Chantaburi, TH</div>
              </div>
            </form>
          </div>
        </section>

        {/* FOOTER */}
        <footer className="border-t border-zinc-200 dark:border-zinc-800 mt-16 md:mt-24">
          <div className="mx-auto max-w-7xl px-4 md:px-8 py-16 md:py-20 flex flex-col md:flex-row items-center justify-between gap-8">
            <p className="text-sm text-zinc-600 dark:text-zinc-300">© 2025 Ns-Coffee-Bar. All rights reserved.</p>
            <div className="flex items-center gap-4 text-zinc-600 dark:text-zinc-300">
              <a href="#" className="inline-flex items-center gap-1 hover:opacity-80">📘 Facebook</a>
              <a href="#" className="inline-flex items-center gap-1 hover:opacity-80">📷 Instagram</a>
            </div>
          </div>
        </footer>
    </div>
  );
}
