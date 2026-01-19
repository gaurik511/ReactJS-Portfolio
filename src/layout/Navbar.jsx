import { Button } from "@/components/Button";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

const navLinks = [
  {href: "#about", lable:"About"},
  {href: "#projects", lable:"Projects"},
  {href: "#experience", lable:"Experience"},
  {href: "#testimonials", lable:"Testimonials"},
];

export const Navbar = () => {

  const [isMobieleMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);

    return() => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
   <header className={`fixed top-0 left-0 right-0 transition-all duration-500 ${isScrolled ? "glass-strong py-3" : "bg-transparent py-5"} z-50`}>
    <nav className="container mx-auto px-6 flex items-center justify-between">
      <a href="#" className="text-xl font-bold tracking-tight hover:text-primary">
        GK<span className="text-primary">.</span>
      </a>

      {/* Desktop Nav */}
      <div className="hidden md:flex items-center gap-1">
        <div className="glass rounded-full px-2 py-1 flex items-center gap-1">
          {navLinks.map((link, index) => (
            <a href={link.href} key={index} className="px-4 py-2 text-sm text-muted-foreground hover:text-foreground rounded-full hover:bg-surface">
              {link.lable}
            </a>
          ))}
        </div>
      </div>

      {/* CTA Button*/}
      <div className="hidden md:block">
        <Button size="sm">Contact Me</Button>
      </div>

      {/* Mobile Menu Button */}
      <button className="md:hidden p-2 text-foreground cursor-pointer" onClick={() => setIsMobileMenuOpen((prev) => !prev )}>
          {isMobieleMenuOpen ? <X size={24} />  : <Menu size={24} /> }
      </button>
    </nav>

    {/* Mobile Menu */}
    {isMobieleMenuOpen && (
    <div className="md:hidden glass-strong animate-fade-in">
      <div className="container mx-auto px-6 py-6 flex flex-col gap-4">
        {navLinks.map((link, index) => (
          <a 
            href={link.href} 
            key={index} 
            onClick={() => setIsMobileMenuOpen(false)}
            className="text-lg text-muted-foreground hover:text-foreground">
            {link.lable}
          </a>
        ))}
        <Button onClick={() => setIsMobileMenuOpen(false)}>Contact Me</Button>
      </div>
    </div>
    )}
   </header>
  )
}


