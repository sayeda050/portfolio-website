import ThemeToggle from "./ThemeToggle";

const navItems = [
 "About",
 "Projects",
 "Research",
 "Experience",
 "Skills",
 "Learning",
 "Contact",
];

export default function Navbar() {
 return (
   <nav className="sticky top-0 z-50 border-b border-[var(--border)] bg-[var(--background)]/70 backdrop-blur-md">
     <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
       <a
         href="#"
         className="text-sm font-semibold tracking-tight"
       >
         Sayeda Nusrat Jahan
       </a>

       <div className="hidden items-center gap-6 md:flex">
         {navItems.map((item) => (
           <a
             key={item}
             href={`#${item.toLowerCase()}`}
             className="text-sm text-[var(--muted)] transition-colors hover:text-[var(--foreground)]"
           >
             {item}
           </a>
         ))}

         <ThemeToggle />
       </div>
     </div>
   </nav>
 );
}
