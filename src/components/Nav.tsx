import GitHub from "./logos/GitHub"
import Instagram from "./logos/Instagram"
import XFormerlyTwitter from "./logos/X"
import YouTube from "./logos/YouTube"

const pages = [
  { title: "About", href: "/" },
  { title: "Blog", href: "/blog" },
  { title: "Projects", href: "/projects" },
]

export default function Nav({ active }: { active: string }) {
  return (
    <div className="border-b border-white/15 py-4 flex justify-center backdrop-blur-xs">
      <div className="w-2xl px-4 md:px-0">
        <ul className="flex flex-row gap-5">
          {pages.map((page) => (
            <li key={page.href}><a href={page.href} className={(active === page.href ? "text-white border-b-white" : "border-b-white/10 text-white/60 hover:text-white hover:border-b-white") + " border-b"}>{page.title}</a></li>
          ))}

          <li className="ml-auto flex gap-3">
            <a href="https://x.com/selimajdev" target="_blank" className="flex items-center gap-2 hover:scale-105 transform-content duration-300">
              <XFormerlyTwitter className="size-3.5" />
            </a>

            <a href="https://github.com/selimaj-dev" target="_blank" className="flex items-center gap-2 hover:scale-105 transform-content duration-300">
              <GitHub className="size-3.5" />
            </a>

            <a href="https://instagram.com/selimaj.dev" target="_blank" className="flex items-center gap-2 hover:scale-105 transform-content duration-300">
              <Instagram className="size-3.5" />
            </a>

            <a href="https://www.youtube.com/@SelimajDev" target="_blank" className="flex items-center gap-2 hover:scale-105 transform-content duration-300">
              <YouTube className="size-3.5" />
            </a>
            Follow me
          </li>
        </ul>
      </div>
    </div>
  )
}
