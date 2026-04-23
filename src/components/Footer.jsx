import { Link } from "react-router-dom";
import { useThemeContext } from "../context/ThemeContext";
import { navLinks } from "../data/navLinks";

export default function Footer() {
    const { theme } = useThemeContext();
    return (
        <footer className="relative px-6 md:px-16 lg:px-24 xl:px-32 mt-40 w-full dark:text-slate-50">
            <img className="absolute max-w-4xl w-full h-auto -mt-150 max-md:px-4 right-0 md:right-16 lg:right-24 xl:right-32 top-0 pointer-events-none opacity-20" src={theme === "dark" ? "/assets/u-removebg-preview.png" : "/assets/u-removebg-preview.png"} alt="landing" width={30} height={40} priority fetchPriority="high" />
            <div className="flex flex-col md:flex-row justify-between w-full gap-10 border-b border-gray-200 dark:border-slate-700 pb-6">
                <div className="md:max-w-114">
                    <a href="https://prebuiltui.com?utm_source=landin">
                        <img className="h-9 md:h-9.5 w-auto shrink-0" src={theme === "dark" ? "/assets/au-light-logo.png" : "/assets/au-dark-logo.png"} alt="Logo" width={140} height={40} priority fetchPriority="high" />
                    </a>
                    <p className="mt-6">
                        Build your project synopsis faster with AI-powered automation. Designed for students, developers, and innovators.

                    </p>
                </div>
                <div className="flex-1 flex items-start md:justify-end gap-20">
                    <div>
                        <h2 className="font-semibold mb-5">Company</h2>
                        <ul className="space-y-2">
                            {navLinks.map((link, index) => (
                                <li key={index}>
                                    <Link to={link.href} className="hover:text-purple-600 transition">{link.name}</Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div>
                        <h2 className="font-semibold mb-5">Get in touch</h2>
                        <div className="space-y-2">
                            <p>+91-8429-201-207</p>
                            <p>ayushuttam52@gmail.com</p>
                        </div>
                    </div>
                </div>
            </div>
            <p className="pt-4 text-center pb-5">
                Copyright 2026 © <a href="https://ayush-uttam732.github.io/PORTFOLIO/">AU-Synopsys AI</a>. All Right Reserved.
            </p>
        </footer>
    );
};