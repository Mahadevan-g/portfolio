import { cn } from "@/lib/utils"

export function SectionHeader({ title, subtitle, className = "" }) {
  return (
    <div className={cn("mb-16", className)}>
      <span className="inline-flex items-center gap-2 mb-4">
        <span className="h-px w-12 bg-accent" />
        <span className="text-xs font-mono font-bold text-accent tracking-widest uppercase">
          Section
        </span>
      </span>
      <h2 className="section-title">{title}</h2>
      {subtitle && <p className="section-subtitle">{subtitle}</p>}
    </div>
  )
}

export function SectionContainer({ children, className = "" }) {
  return (
    <section className={cn("relative z-10 section", className)}>
      <div className="max-w-7xl mx-auto">{children}</div>
    </section>
  )
}

export function GlassCard({ children, className = "", hover = true }) {
  return (
    <div
      className={cn(
        "relative rounded-2xl border border-gray-100 bg-white/90 backdrop-blur-md p-8 transition-all duration-300",
        hover ? "group hover:border-accent/40 hover:shadow-[0_24_48px_-16px_rgba(37,99,235,0.10)] hover:-translate-y-[3px]" : "",
        className
      )}
    >
      {children}
    </div>
  )
}

export function CodeLabel({ children, className = "" }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-gray-100 bg-gray-50 text-xs font-mono text-gray-600 font-medium",
        className
      )}
    >
      {children}
    </span>
  )
}

export function SectionDivider({ className = "" }) {
  return (
    <div className={cn("h-px w-full bg-gray-100 mx-auto", className)} />
  )
}
