import { Button } from "@/components/ui/button";

export default function Hero() {
 return (
   <section className="mx-auto flex min-h-screen max-w-7xl flex-col justify-center px-6 py-20 md:flex-row md:items-center md:gap-20">
     <div className="flex-1 space-y-6">
       <h1 className="text-5xl font-bold tracking-tight md:text-6xl">
         Sayeda Nusrat Jahan
       </h1>

       <p className="max-w-2xl text-lg text-[var(--muted)]">
         Computer Science student exploring AI, R&D, and the space between
         academia and industry — with leadership rooted in expanding access to
         learning for underserved communities.
       </p>

       <p className="max-w-2xl leading-relaxed text-[var(--muted)]">
         I am currently exploring machine learning, research culture, and
         technology-driven social impact while building projects that connect
         academia, engineering, and accessible education.
       </p>

       <div className="flex flex-wrap gap-4">
         <Button>Resume</Button>
         <Button variant="outline">GitHub</Button>
         <Button variant="outline">LinkedIn</Button>
         <Button variant="ghost">Contact</Button>
       </div>
     </div>

     <div className="mt-12 flex justify-center md:mt-0">
       <div className="h-80 w-80 rounded-3xl border border-[var(--border)] bg-slate-200 dark:bg-slate-800" />
     </div>
   </section>
 );
}
