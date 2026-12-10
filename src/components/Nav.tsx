import XFormerlyTwitter from "./logos/X"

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

          <li className="ml-auto">
            <a href="https://x.com/selimajdev" target="_blank" className="flex items-center gap-2">
              <XFormerlyTwitter className="size-3.5" />
              Follow me
            </a>
          </li>
        </ul>
      </div>
    </div>
  )
}
