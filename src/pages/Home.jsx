"use client"
import { useState } from "react";
import { VideoIcon } from "lucide-react";
import Marquee from "react-fast-marquee";
import { companiesLogo } from "../data/companiesLogo";
import { featuresData } from "../data/featuresData";
import SectionTitle from "../components/SectionTitle";
import { useThemeContext } from "../context/ThemeContext";
import { FaqSection } from "../sections/FaqSection";
import Pricing from "../sections/Pricing";
import { Link } from "react-router-dom";
import { useClerk, useUser } from "@clerk/clerk-react";




export default function Page() {
    const [open, setOpen] = useState(false);

    const { theme } = useThemeContext();

    const { isLoaded, user } = useUser();
    const { openSignIn } = useClerk();

    if (!isLoaded) return null;

    return (
        <>
            <div className="flex flex-col items-center justify-center text-center px-4 bg-[url('/assets/light-hero-gradient.svg')] dark:bg-[url('/assets/dark-hero-gradient.svg')] bg-no-repeat bg-cover">
                <div className="flex flex-wrap items-center justify-center gap-3 p-1.5 pr-4 mt-46 rounded-full border border-slate-300 dark:border-slate-600 bg-white/70 dark:bg-slate-600/20">
                    <div className="flex items-center -space-x-3">
                        <img className="size-7 rounded-full" height={50} width={50}
                            src="https://images.unsplash.com/photo-1633332755192-727a05c4013d?q=80&w=50"
                            alt="userImage1" />
                        <img className="size-7 rounded-full" height={50} width={50}
                            src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=50"
                            alt="userImage2" />
                        <img className="size-7 rounded-full" height={50} width={50}
                            src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=50&h=50&auto=format&fit=crop"
                            alt="userImage3" />
                    </div>
                    <p className="text-xs">Join 500+ Students & Developers 🎓</p>
                </div>
                <h1 className="mt-2 text-5xl/15 md:text-[64px]/19 font-semibold max-w-2xl">
                    Generate full project synopsis in{" "}
                    <span className="bg-gradient-to-r from-[#923FEF] dark:from-[#C99DFF] to-[#C35DE8] dark:to-[#E1C9FF] bg-clip-text text-transparent">seconds</span>
                </h1>
                <p className="text-base dark:text-slate-300 max-w-lg mt-2">
                    Create complete 40–50 page project synopsis with proper formatting, tech stack, diagrams, and viva questions — powered by AI.

                </p>
                <div className="flex items-center gap-4 mt-8">
                    <Link
                        to="/generate"
                        className="bg-purple-600 hover:bg-purple-700 transition text-white rounded-md px-6 h-11 flex items-center justify-center"
                    >
                        Generate Now
                    </Link>

                    {/* <button className="flex items-center gap-2 border border-purple-900 transition text-slate-600 dark:text-white rounded-md px-6 h-11">
                        <VideoIcon strokeWidth={1} />
                        <span>Watch demo</span>
                    </button> */}

                    <button
                        onClick={() => setOpen(true)}
                        className="flex items-center gap-2 border border-purple-900 transition text-slate-600 dark:text-white rounded-md px-6 h-11"
                    >
                        <VideoIcon strokeWidth={1} />
                        <span>Watch demo</span>
                    </button>

                    {open && (
                        <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
                            <div className="bg-white dark:bg-slate-800 p-6 rounded-lg text-center">
                                <h2 className="text-lg font-semibold mb-2">🚧 Coming Soon</h2>
                                <p className="text-gray-600 dark:text-gray-300">
                                    Currently video is not avilable. 🎬
                                </p>

                                <button
                                    onClick={() => setOpen(false)}
                                    className="mt-4 px-4 py-2 bg-purple-600 text-white rounded"
                                >
                                    Close
                                </button>
                            </div>
                        </div>
                    )}


                </div>
                <h3 className="text-base text-center text-slate-400 mt-28 pb-14 font-medium">
                    Trusted by students from top colleges across India 🇮🇳
                </h3>
                <Marquee className="max-w-5xl mx-auto" gradient={true} speed={25} gradientColor={theme === "dark" ? "#000" : "#fff"}>
                    <div className="flex items-center justify-center">
                        {[...companiesLogo, ...companiesLogo].map((company, index) => (
                            <img key={index} className="mx-11" src={company.logo} alt={company.name} width={100} height={100} />
                        ))}
                    </div>
                </Marquee>
            </div>

            <SectionTitle text1="FEATURES" text2="Built for Students & Developers 🎯" text3="Generate full structured synopsis with smart AI in seconds." />

            <div className="flex flex-wrap items-center justify-center gap-6 md:gap-4 mt-10 px-6 md:px-16 lg:px-24 xl:px-32">
                {featuresData.map((feature, index) => (
                    <div key={index} className="p-6 rounded-xl space-y-3 border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800/20 max-w-80 md:max-w-66">
                        <feature.icon className="text-purple-500 size-8 mt-4" strokeWidth={1.3} />
                        <h3 className="text-base font-medium">{feature.title}</h3>
                        <p className="text-slate-400 line-clamp-2">{feature.description}</p>
                    </div>
                ))}
            </div>

            <Pricing />

            <FaqSection />

            <div className="flex flex-col items-center text-center justify-center mt-20">
                <h3 className="text-3xl font-semibold mt-16 mb-4">Ready to Get Started?</h3>
                <p className="text-slate-600 dark:text-slate-200 max-w-xl mx-auto">
                    Join thousands of satisfied customers and transform your business today.
                </p>
                <div className="flex items-center gap-4 mt-8">

                    {/* START FREE TRIAL CHECK USER LOGIN OR NOT */}
                    {!user ? (
                        <>
                            <button
                                onClick={() => openSignIn({ afterSignInUrl: "/generate" })}
                                className="hidden md:block hover:bg-slate-100 dark:hover:bg-purple-950 px-4 py-2 border border-purple-600 rounded-md"
                            >
                                Start free trial
                            </button>
                        </>
                    ) : (
                        <Link to="/generate" className="bg-purple-600 hover:bg-purple-700 transition text-white rounded-md px-6 h-11 pt-3">
                            Start free trial
                        </Link>
                    )}

                    {/* <Link to="/generate" className="bg-purple-600 hover:bg-purple-700 transition text-white rounded-md px-6 h-11">
                        Start free trial
                    </Link> */}




                    {/* <button className="bg-purple-600 hover:bg-purple-700 transition text-white rounded-md px-6 h-11">
                        Start free trial
                    </button> */}

                    <button className="border border-purple-900 transition text-slate-600 dark:text-white rounded-md px-6 h-11">
                        Contact sales
                    </button>
                </div>
            </div>

        </>
    );
}