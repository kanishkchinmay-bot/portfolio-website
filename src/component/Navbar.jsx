import React, { useEffect, useState } from "react";

const Navbar = () => {
    const navLinks = [
        { name: "Home", path: "#home" },
        { name: "Projects", path: "#projects" },
        { name: "Skills", path: "#skills" },
        { name: "About", path: "#about" },
        { name: "Contact", path: "#contact" },
    ];

    const [isScrolled, setIsScrolled] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };

        window.addEventListener("scroll", handleScroll);

        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, []);

    return (
        <>
            {/* Navbar */}
          <nav
  className={`fixed top-0 left-0 z-50 w-full border-b transition-all duration-500 ${
    isScrolled
      ? "border-white/10 bg-black/75 shadow-lg backdrop-blur-xl"
      : "border-white/5 bg-black/40 backdrop-blur-xl"
  }`}
>
                <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">

                    {/* Logo */}
                    <a
                        href="#home"
                        className="flex items-center gap-2"
                        onClick={() => setIsMenuOpen(false)}
                    >
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/20 bg-white/10 text-lg font-bold text-white backdrop-blur-sm">
                            &lt;/&gt;
                        </div>

                        <span className="hidden text-lg font-semibold text-white sm:block">

                        </span>
                    </a>

                    {/* Desktop Navigation */}
                    {/* Desktop Navigation */}
<div className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-8 lg:flex">

  {navLinks.map((link) => (
    <a
      key={link.name}
      href={link.path}
      className="group relative h-6 overflow-hidden whitespace-nowrap text-sm font-medium"
    >

      {/* First Text */}
      <span
        className={`block transition-transform duration-300 ease-in-out group-hover:-translate-y-6 ${
          isScrolled ? "text-gray-300" : "text-gray-200"
        }`}
      >
        {link.name}
      </span>

      {/* Second Text */}
      <span
        className={`absolute left-0 top-6 block transition-transform duration-300 ease-in-out group-hover:-translate-y-6 ${
          isScrolled ? "text-white" : "text-white"
        }`}
      >
        {link.name}
      </span>

    </a>
  ))}

</div>

                    {/* Desktop Right */}
                    <div className="hidden items-center gap-3 lg:flex">

                        {/* GitHub */}
                        <a
                            href="#"
                            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-gray-300 transition hover:border-white/30 hover:bg-white/10 hover:text-white"
                            aria-label="GitHub"
                        >
                            <svg
                                className="h-5 w-5"
                                fill="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.55v-2.1c-3.2.7-3.88-1.54-3.88-1.54-.53-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.23-1.28-5.23-5.68 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.47.11-3.06 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 5.79 0c2.21-1.49 3.18-1.18 3.18-1.18.63 1.59.23 2.77.11 3.06.74.81 1.19 1.84 1.19 3.1 0 4.41-2.69 5.38-5.25 5.67.41.36.78 1.08.78 2.18v3.23c0 .3.21.66.8.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
                            </svg>
                        </a>

                        {/* Resume */}
                        <a
                            href="#"
                            className="rounded-full bg-white px-5 py-2.5 text-sm font-medium text-black transition duration-300 hover:bg-gray-200"
                        >
                            Resume
                        </a>

                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                        className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white lg:hidden"
                        aria-label="Toggle menu"
                    >
                        {isMenuOpen ? (
                            <svg
                                className="h-5 w-5"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                viewBox="0 0 24 24"
                            >
                                <path d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        ) : (
                            <svg
                                className="h-5 w-5"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                viewBox="0 0 24 24"
                            >
                                <path d="M4 6h16M4 12h16M4 18h16" />
                            </svg>
                        )}
                    </button>

                </div>

                {/* Mobile Dropdown */}
                <div
                    className={`overflow-hidden border-t border-white/10 bg-black/95 backdrop-blur-xl transition-all duration-300 lg:hidden ${isMenuOpen
                            ? "max-h-[500px] opacity-100"
                            : "max-h-0 opacity-0"
                        }`}
                >
                    <div className="mx-auto flex max-w-7xl flex-col px-6 py-6">

                        {navLinks.map((link) => (
                            <a
                                key={link.name}
                                href={link.path}
                                onClick={() => setIsMenuOpen(false)}
                                className="border-b border-white/10 py-4 text-center text-base font-medium text-gray-300 transition hover:text-white"
                            >
                                {link.name}
                            </a>
                        ))}

                        <a
                            href="#"
                            className="mt-5 rounded-full bg-white py-3 text-center text-sm font-medium text-black transition hover:bg-gray-200"
                        >
                            Resume
                        </a>

                    </div>
                </div>
            </nav>
        </>
    );
};

export default Navbar;