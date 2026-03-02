import { useState } from "react";
import { Menu, X } from "lucide-react"

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="w-5/6 mx-auto mt-5">
            <nav className="bg-background p-4 lg:p-7 shadow-lg rounded-lg">
                
                {/* Header */}
                <div className="flex items-center justify-between">
                
                    <span className="text-primary font-bold text-xl">
                        Portfolio
                    </span>

                    {/* Hamburger (mobile) */}
                    <button
                        className="text-white lg:hidden"
                        onClick={() => setIsOpen(!isOpen)}
                        aria-label="Toggle menu"
                    >
                        {!isOpen ? <Menu/> : <X/>}

                    </button>

                    {/* Menu desktop */}
                    <ul className="hidden lg:flex text-white text-sm md:text-md gap-10 uppercase font-semibold">
                        <NavItem href="#about" label="About me" />
                        <NavItem href="#projects" label="Projects" />
                        <NavItem href="#tech" label="Technologies" />
                        <NavItem href="#experience" label="Experience" />
                    </ul>
                </div>

                {/* Menu mobile */}
                {isOpen && (
                <ul className="mt-6 flex flex-col gap-4 text-white uppercase font-semibold lg:hidden">
                    <NavItem href="#about" label="About me" onClick={() => setIsOpen(false)} />
                    <NavItem href="#projects" label="Projects" onClick={() => setIsOpen(false)} />
                    <NavItem href="#tech" label="Technologies" onClick={() => setIsOpen(false)} />
                    <NavItem href="#experience" label="Experience" onClick={() => setIsOpen(false)} />
                </ul>
                )}
            </nav>
        </div>
    );
};

const NavItem = ({ href, label, onClick }) => (
    <li>
        <a href={href} onClick={onClick} className="no-underline block">
            <span className="
                block px-4 py-2 rounded-lg
                hover:bg-primary transition-all
            ">
                {label}
            </span>
        </a>
    </li>
);

export default Navbar;
