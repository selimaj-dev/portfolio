import GitHub from "./logos/GitHub";
import Instagram from "./logos/Instagram";
import XFormerlyTwitter from "./logos/X";
import YouTube from "./logos/YouTube";

const pages = [
  { title: "About", href: "/" },
  { title: "Blog", href: "/blog" },
  { title: "Projects", href: "/projects" },
];

const socials = [
  { label: "X", href: "https://x.com/selimajdev", icon: XFormerlyTwitter },
  { label: "GitHub", href: "https://github.com/selimaj-dev", icon: GitHub },
  {
    label: "Instagram",
    href: "https://instagram.com/selimaj.dev",
    icon: Instagram,
  },
  {
    label: "YouTube",
    href: "https://www.youtube.com/@SelimajDev",
    icon: YouTube,
  },
];

export default function Nav({ active }: { active: string }) {
  return (
    <nav
      aria-label="Primary"
      className="border-b border-white/15 px-4 py-2 backdrop-blur-xs sm:py-4"
    >
      <div className="mx-auto flex max-w-2xl flex-wrap items-center justify-between gap-x-3 gap-y-1 text-sm sm:text-base">
        <ul className="flex flex-wrap items-center gap-x-2 sm:gap-x-5">
          {pages.map((page) => {
            const isActive = active === page.href;

            return (
              <li key={page.href}>
                <a
                  href={page.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`flex min-h-8 items-center underline underline-offset-4 sm:min-h-0 ${
                    isActive
                      ? "text-white decoration-white"
                      : "text-white/60 decoration-white/10 hover:text-white hover:decoration-white"
                  }`}
                >
                  {page.title}
                </a>
              </li>
            );
          })}
        </ul>

        <div className="ml-auto flex items-center gap-3">
          <ul aria-label="Social links" className="flex items-center sm:gap-3">
            {socials.map(({ label, href, icon: Icon }) => (
              <li key={href}>
                <a
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="flex h-8 w-7 items-center justify-center transition-transform duration-300 hover:scale-105 sm:h-auto sm:w-auto"
                >
                  <Icon aria-hidden="true" className="size-3.5" />
                </a>
              </li>
            ))}
          </ul>
          <span className="hidden sm:inline">Follow me</span>
        </div>
      </div>
    </nav>
  );
}
