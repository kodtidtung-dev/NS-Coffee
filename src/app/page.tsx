"use client";

import React, { useEffect, useState } from "react";
import {
  Menu as MenuIcon,
  Moon,
  Sun,
  ArrowRight,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";

export default function CoffeeTimeLanding() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dark, setDark] = useState(false);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    // Check system preference and saved preference
    const saved = localStorage.getItem("ns-coffee-theme");
    const prefersDark = window.matchMedia(
      "(prefers-color-scheme: dark)"
    ).matches;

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

  const NavLink = ({
    href,
    children,
  }: {
    href: string;
    children: React.ReactNode;
  }) => {
    const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
      }
    };
    return (
      <a
        href={href}
        onClick={handleClick}
        className="text-sm md:text-base font-medium text-zinc-700 dark:text-zinc-200 hover:opacity-80 hover:scale-105 transition-all duration-300 relative group"
      >
        {children}
        <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-zinc-800 dark:bg-zinc-200 group-hover:w-full transition-all duration-300"></span>
      </a>
    );
  };

  const SectionHeader = ({
    title,
    subtitle,
  }: {
    title: string;
    subtitle?: string;
  }) => (
    <div className="max-w-2xl">
      <h2 className="text-2xl md:text-4xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-50">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-zinc-600 dark:text-zinc-300 leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-zinc-50 via-white to-zinc-100 dark:from-zinc-950 dark:via-zinc-900 dark:to-zinc-950 text-zinc-900 dark:text-zinc-50 transition-all duration-700">
      {/* NAVBAR */}
      <header className="sticky top-0 z-50 backdrop-blur-xl supports-[backdrop-filter]:bg-white/80 dark:supports-[backdrop-filter]:bg-zinc-900/80 bg-white/95 dark:bg-zinc-900/95 border-b border-zinc-200/50 dark:border-zinc-800/50 shadow-sm dark:shadow-zinc-900/20 transition-all duration-300">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <div className="h-16 md:h-20 flex items-center justify-between">
            <a href="#hero" className="flex items-center gap-2 group">
              <img
                src="/ns.logowhite.png"
                alt="NS Logo"
                className="w-28 h-28 transition-transform duration-500 group-hover:scale-110 group-hover"
              />
            </a>

            <nav className="hidden md:flex items-center gap-8">
              <NavLink href="#hero">Home</NavLink>
              <NavLink href="#about">About</NavLink>
              <NavLink href="#menu">Menu</NavLink>
              <NavLink href="#contact">Contact</NavLink>
            </nav>

            <div className="flex items-center gap-2 md:gap-3"></div>
          </div>

          {/* Mobile menu */}
          {mobileOpen && (
            <div className="md:hidden pb-4 -mt-2 animate-in slide-in-from-top-2 fade-in duration-300">
              <div className="flex flex-col gap-2 p-3 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white/95 dark:bg-zinc-900/95 backdrop-blur-xl shadow-lg">
                {[
                  { name: "Home", href: "#hero" },
                  { name: "About", href: "#about" },
                  { name: "Menu", href: "#menu" },
                  { name: "Contact", href: "#contact" },
                ].map((item) => (
                  <a
                    key={item.name}
                    href={item.href}
                    className="px-3 py-2 rounded-xl hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-all duration-200 hover:translate-x-2"
                  >
                    {item.name}
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
      </header>

      {/* HERO */}
      <section
        id="hero"
        className="relative overflow-hidden animate-in fade-in slide-in-from-bottom-8 duration-1000"
        style={{ transform: `translateY(${scrollY * 0.1}px)` }}
      >
        <div className="mx-auto max-w-7xl px-4 md:px-8 py-16 md:py-28 grid md:grid-cols-2 gap-10 items-center">
          <div className="relative animate-in slide-in-from-left-8 duration-1000 delay-300">
            <div className="aspect-[2/2] rounded-3xl border border-zinc-200 dark:border-zinc-800 overflow-hidden shadow-2xl hover:shadow-3xl transition-all duration-500 group">
              <img
                src="/ns-store.jpg"
                alt="NS Store"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
            </div>
            <div
              className="absolute -z-10 inset-0 blur-3xl opacity-40 dark:opacity-30"
              aria-hidden
              style={{ transform: `translateY(${scrollY * -0.2}px)` }}
            >
              <div className="w-72 h-72 md:w-96 md:h-96 bg-gradient-to-br from-blue-200/20 via-purple-200/20 to-pink-200/20 dark:from-blue-900/20 dark:via-purple-900/20 dark:to-pink-900/20 rounded-full absolute -top-10 -left-10 animate-pulse" />
            </div>
          </div>

          <div className="animate-in slide-in-from-right-8 duration-1000 delay-500">
            <p className="text-xs uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
              Premium Coffee
            </p>
            <div className="mt-3 flex items-center gap-4 group">
              <h1 className="text-4xl md:text-6xl font-black leading-[1.1] bg-gradient-to-r from-zinc-900 via-zinc-700 to-zinc-900 dark:from-zinc-100 dark:via-zinc-300 dark:to-zinc-100 bg-clip-text text-transparent animate-pulse">
                NS COFFEE BAR
              </h1>
            </div>
            <p className="mt-3 text-xl md:text-2xl text-zinc-600 dark:text-zinc-300">
              กาแฟคุณภาพ สำหรับทุกเช้าวันใหม่
            </p>
            <p className="mt-5 text-zinc-600 dark:text-zinc-300 max-w-xl">
              เสิร์ฟความสดชื่นด้วยเมล็ดกาแฟคัดพิเศษ รสชาติที่คุณต้องประทับใจ —
              ดีไซน์มินิมอล โฟกัสประสบการณ์ใช้งานแบบสะอาดตาในธีมขาว/ดำ
              พร้อมโหมดมืด
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#menu"
                className="inline-flex items-center gap-2 rounded-2xl px-5 py-3 border border-zinc-900 dark:border-zinc-100 font-semibold hover:-translate-y-1 hover:shadow-lg hover:shadow-zinc-300/50 dark:hover:shadow-zinc-700/50 transition-all duration-300 group"
              >
                ดูเมนู{" "}
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-2xl px-5 py-3 bg-gradient-to-r from-zinc-800 via-zinc-900 to-zinc-800 dark:from-zinc-200 dark:via-white dark:to-zinc-200 text-white dark:text-zinc-900 font-semibold hover:-translate-y-1 hover:shadow-xl hover:shadow-zinc-500/30 transition-all duration-300 hover:scale-105"
              >
                ติดต่อเรา
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section
        id="about"
        className="mx-auto max-w-7xl px-4 md:px-8 py-16 md:py-24 animate-in fade-in slide-in-from-bottom-4 duration-1000"
        style={{ transform: `translateY(${scrollY * 0.05}px)` }}
      >
        <div className="grid md:grid-cols-2 gap-12 items-start">
          <SectionHeader
            title="เกี่ยวกับเรา"
            subtitle="NS coffee bar เริ่มต้นจากความรักในกาแฟ เราคัดสรรเมล็ดคุณภาพและชงด้วยความใส่ใจ เพื่อมอบรสชาติที่ดีที่สุดในทุกแก้ว และมีเมล็ดให้เลือกหลากหลายสไตล์"
          />
          <div className="grid sm:grid-cols-3 gap-4">
            {[
              { label: "Ma Family", image: "/mafam.jpg" },
              { label: "Moo peanut", image: "/moo peanut.jpg" },
              { label: "Pink Bourbon", image: "/pinky.jpg" },
            ].map((item, index) => (
              <div
                key={item.label}
                className="rounded-2xl border border-zinc-200 dark:border-zinc-800 p-5 text-center group hover:-translate-y-2 hover:shadow-xl hover:shadow-zinc-300/30 dark:hover:shadow-zinc-700/30 transition-all duration-500 hover:bg-gradient-to-b hover:from-white hover:to-zinc-50 dark:hover:from-zinc-900 dark:hover:to-zinc-800"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="mx-auto w-16 h-16 rounded-xl overflow-hidden mb-3 group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                  <img
                    src={item.image}
                    alt={item.label}
                    className="w-full h-full object-cover"
                  />
                </div>
                <p className="font-semibold group-hover:text-zinc-600 dark:group-hover:text-zinc-300 transition-colors duration-300">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MENU */}
      <section
        id="menu"
        className="mx-auto max-w-7xl px-4 md:px-8 py-16 md:py-24 animate-in fade-in slide-in-from-bottom-4 duration-1000"
      >
        <SectionHeader
          title="เมนูยอดนิยม"
          subtitle="เลือกสไตล์ที่ใช่สำหรับคุณ — ทั้งร้อน เย็น และเมนูซิกเนเจอร์ของร้าน"
        />

        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            { name: "Latte", desc: "นุ่มละมุน กลมกล่อม", image: "/latte.jpg" },
            {
              name: "Hot Latte",
              desc: "ร้อน หอม อุ่นใจ",
              image: "/hot latte.jpg",
            },
            { name: "Coffee", desc: "กาแฟคลาสสิค", image: "/coffee.jpg" },
            { name: "Lemon", desc: "สดชื่น เปรี้ยวหวาน", image: "/lemon.jpg" },
          ].map((item, index) => (
            <div
              key={item.name}
              className="group rounded-2xl border border-zinc-200 dark:border-zinc-800 overflow-hidden hover:shadow-2xl hover:-translate-y-4 transition-all duration-500 hover:bg-gradient-to-b hover:from-zinc-50 hover:to-white dark:hover:from-zinc-900 dark:hover:to-zinc-800 cursor-pointer"
              style={{ animationDelay: `${index * 150}ms` }}
            >
              <div className="aspect-square overflow-hidden relative">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              </div>
              <div className="p-5">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold text-lg group-hover:text-zinc-600 dark:group-hover:text-zinc-300 transition-colors duration-300">
                    {item.name}
                  </h3>
                  <ArrowRight className="w-4 h-4 opacity-60 group-hover:translate-x-2 group-hover:text-zinc-800 dark:group-hover:text-zinc-200 transition-all duration-300" />
                </div>
                <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-300 group-hover:text-zinc-500 dark:group-hover:text-zinc-400 transition-colors duration-300">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section
        id="contact"
        className="relative mx-auto max-w-7xl px-4 md:px-8 py-16 md:py-24 animate-in fade-in slide-in-from-bottom-4 duration-1000"
      >
        {/* Background Image */}
        <div className="absolute inset-0 rounded-3xl overflow-hidden opacity-10 dark:opacity-50">
          <img
            src="/nshand.jpg"
            alt="NS Hand"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="relative grid lg:grid-cols-2 gap-10">
          <SectionHeader
            title="ติดต่อเรา"
            subtitle="สนใจสั่งเมล็ดกาแฟ หรืออยากได้เดริเวรี่สามารถ ทักมาได้เลย"
          />

          <form
            onSubmit={(e) => {
              e.preventDefault();
              alert(
                "ส่งแบบฟอร์มตัวอย่างแล้ว (เดโม) – ในโปรดักชันให้เชื่อมต่ออีเมลหรือ API"
              );
            }}
            className="rounded-3xl border border-zinc-200 dark:border-zinc-800 p-6 md:p-8 bg-gradient-to-br from-white via-zinc-50 to-white dark:from-zinc-900 dark:via-zinc-800 dark:to-zinc-900 backdrop-blur-xl shadow-2xl hover:shadow-3xl transition-all duration-500"
          >
            <div className="grid grid-cols-1 gap-4">
              <input
                className="rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-950 px-4 py-3 outline-none focus:border-zinc-500 dark:focus:border-zinc-400 focus:ring-2 focus:ring-zinc-200 dark:focus:ring-zinc-700 transition-all duration-300"
                placeholder="ชื่อ"
              />
              <input
                className="rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-950 px-4 py-3 outline-none focus:border-zinc-500 dark:focus:border-zinc-400 focus:ring-2 focus:ring-zinc-200 dark:focus:ring-zinc-700 transition-all duration-300"
                placeholder="อีเมล"
                type="email"
              />
              <textarea
                className="rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-950 px-4 py-3 h-32 outline-none focus:border-zinc-500 dark:focus:border-zinc-400 focus:ring-2 focus:ring-zinc-200 dark:focus:ring-zinc-700 transition-all duration-300 resize-none"
                placeholder="ข้อความ"
              />
              <button
                type="submit"
                className="mt-2 inline-flex items-center gap-2 rounded-2xl px-5 py-3 bg-gradient-to-r from-zinc-800 via-zinc-900 to-zinc-800 dark:from-zinc-200 dark:via-white dark:to-zinc-200 text-white dark:text-zinc-900 font-semibold hover:-translate-y-1 hover:shadow-xl hover:shadow-zinc-500/30 transition-all duration-300 hover:scale-105 group"
              >
                ส่งข้อความ{" "}
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
              </button>
            </div>

            <div className="mt-6 grid sm:grid-cols-3 gap-3 text-sm">
              <div className="flex items-center gap-2 hover:text-zinc-600 dark:hover:text-zinc-300 transition-colors duration-300 cursor-pointer group">
                <Mail className="w-4 h-4 group-hover:scale-110 transition-transform duration-300" />{" "}
                hello@Nscoffee.dev
              </div>
              <div className="flex items-center gap-2 hover:text-zinc-600 dark:hover:text-zinc-300 transition-colors duration-300 cursor-pointer group">
                <Phone className="w-4 h-4 group-hover:scale-110 transition-transform duration-300" />{" "}
                02-000-0000
              </div>
              <div className="flex items-center gap-2 hover:text-zinc-600 dark:hover:text-zinc-300 transition-colors duration-300 cursor-pointer group">
                <MapPin className="w-4 h-4 group-hover:scale-110 transition-transform duration-300" />{" "}
                Chantaburi, TH
              </div>
            </div>
          </form>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-zinc-200/50 dark:border-zinc-800/50 mt-16 md:mt-24 bg-gradient-to-r from-zinc-50 via-white to-zinc-50 dark:from-zinc-950 dark:via-zinc-900 dark:to-zinc-950">
        <div className="mx-auto max-w-7xl px-4 md:px-8 py-16 md:py-20 flex flex-col md:flex-row items-center justify-between gap-8">
          <p className="text-sm text-zinc-600 dark:text-zinc-300">
            © 2025 Ns-Coffee-Bar. All rights reserved.
          </p>
          <div className="flex items-center gap-4 text-zinc-600 dark:text-zinc-300">
            <a
              href="#"
              className="inline-flex items-center gap-1 hover:opacity-80 hover:scale-110 hover:-translate-y-1 transition-all duration-300 group"
            >
              📘{" "}
              <span className="group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-300">
                Facebook
              </span>
            </a>
            <a
              href="#"
              className="inline-flex items-center gap-1 hover:opacity-80 hover:scale-110 hover:-translate-y-1 transition-all duration-300 group"
            >
              📷{" "}
              <span className="group-hover:text-pink-600 dark:group-hover:text-pink-400 transition-colors duration-300">
                Instagram
              </span>
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
