import { MenuIcon, XIcon, Sparkles, FolderEdit, GalleryHorizontal, DollarSign } from "lucide-react";
import { useEffect, useState } from "react";
import { useThemeContext } from "../context/ThemeContext";
import { navLinks } from "../data/navLinks";
import { Link, useNavigate } from "react-router-dom";
import ThemeToggle from "./ThemeToggle";
import { useClerk, useUser, UserButton } from "@clerk/clerk-react";
import { PrimaryButton, GhostButton } from "./Buttons";

export default function Navbar() {
    const [openMobileMenu, setOpenMobileMenu] = useState(false);
    const { theme } = useThemeContext();
    const navigate = useNavigate();

    const { isLoaded, user } = useUser();
    const { openSignIn, openSignUp } = useClerk();

    useEffect(() => {
        if (openMobileMenu) {
            document.body.classList.add("max-md:overflow-hidden");
        } else {
            document.body.classList.remove("max-md:overflow-hidden");
        }
    }, [openMobileMenu]);

    if (!isLoaded) return null;

    return (
        <nav className={`flex items-center justify-between fixed z-50 top-0 w-full px-6 md:px-16 lg:px-24 xl:px-32 py-4 ${openMobileMenu ? "" : "backdrop-blur"}`}>

            {/* Logo */}
            <Link to="/">
                <img
                    className="h-9 w-auto"
                    src={theme === "dark" ? "/assets/au-light-logo.png" : "/assets/au-dark-logo.png"}
                    alt="Logo"
                />
            </Link>

            {/* Desktop Links */}
            <div className="hidden items-center md:gap-8 lg:gap-9 md:flex lg:pl-20">
                {navLinks.map((link) => (
                    <Link
                        key={link.name}
                        to={link.href}
                        className="hover:text-purple-600 transition"
                    >
                        {link.name}
                    </Link>
                ))}
            </div>

            {/* Mobile Menu */}
            <div
                className={`fixed inset-0 flex flex-col items-center justify-center gap-6 text-lg font-medium bg-white/70 dark:bg-black/60 backdrop-blur-md md:hidden transition duration-300 ${openMobileMenu ? "translate-x-0" : "-translate-x-full"
                    }`}
            >
                {navLinks.map((link) => (
                    <Link
                        key={link.name}
                        to={link.href}
                        onClick={() => setOpenMobileMenu(false)}
                    >
                        {link.name}
                    </Link>
                ))}

                {!user ? (
                    <div className="flex flex-col items-center gap-3">
                        <button
                            onClick={() => openSignIn()}
                            className="text-sm font-medium text-gray-700 dark:text-gray-300"
                        >
                            Sign in
                        </button>
                        <PrimaryButton onClick={() => openSignUp()}>
                            Get Started
                        </PrimaryButton>
                    </div>
                ) : (
                    <div className="flex flex-col items-center gap-3">
                        <GhostButton onClick={() => navigate("/plans")}>
                            Credits: 20
                        </GhostButton>

                        <UserButton>
                            <UserButton.MenuItems>
                                <UserButton.Action
                                    label="Generate"
                                    labelIcon={<Sparkles size={14} />}
                                    onClick={() => navigate("/generate")}
                                />

                                <UserButton.Action
                                    label="My Generations"
                                    labelIcon={<FolderEdit size={14} />}
                                    onClick={() => navigate("/my-generations")}
                                />

                                <UserButton.Action
                                    label="Community"
                                    labelIcon={<GalleryHorizontal size={14} />}
                                    onClick={() => navigate("/community")}
                                />

                                <UserButton.Action
                                    label="Plans"
                                    labelIcon={<DollarSign size={14} />}
                                    onClick={() => navigate("/plans")}
                                />
                            </UserButton.MenuItems>
                        </UserButton>
                    </div>
                )}

                {/* Close Button */}
                <button
                    className="size-10 flex items-center justify-center bg-purple-600 hover:bg-purple-700 text-white rounded-md"
                    onClick={() => setOpenMobileMenu(false)}
                >
                    <XIcon />
                </button>
            </div>

            {/* Right Section */}
            <div className="flex items-center gap-4">
                <ThemeToggle />

                {!user ? (
                    <>
                        <button
                            onClick={() => openSignIn()}
                            className="hidden md:block hover:bg-slate-100 dark:hover:bg-purple-950 px-4 py-2 border border-purple-600 rounded-md"
                        >
                            Sign in
                        </button>

                        <button
                            onClick={() => openSignUp()}
                            className="hidden md:block px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-md"
                        >
                            Get started
                        </button>
                    </>
                ) : (
                    <UserButton />
                )}

                {/* Mobile Menu Button */}
                <button onClick={() => setOpenMobileMenu(!openMobileMenu)} className="md:hidden">
                    <MenuIcon size={26} />
                </button>
            </div>
        </nav>
    );
}