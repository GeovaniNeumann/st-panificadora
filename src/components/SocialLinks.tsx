import { siteConfig } from "@/data/site";
import { FacebookIcon, InstagramIcon, TikTokIcon } from "./SocialIcons";

const networks = [
  { name: "TikTok", href: siteConfig.social.tiktok, Icon: TikTokIcon },
  { name: "Instagram", href: siteConfig.social.instagram, Icon: InstagramIcon },
  { name: "Facebook", href: siteConfig.social.facebook, Icon: FacebookIcon },
] as const;

type Props = { className?: string };

/** Mostra apenas as redes que possuem link configurado em siteConfig.social. */
export default function SocialLinks({ className = "" }: Props) {
  const active = networks.filter((n) => n.href);
  if (active.length === 0) return null;

  return (
    <ul className={`flex items-center gap-3 ${className}`}>
      {active.map(({ name, href, Icon }) => (
        <li key={name}>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${name} da ${siteConfig.shortName}`}
            className="group inline-flex h-11 w-11 items-center justify-center rounded-full border border-brand-gold/60 bg-brand-black/40 text-brand-gold-light transition duration-300 hover:-translate-y-0.5 hover:bg-brand-gold hover:text-brand-black hover:shadow-lg hover:shadow-brand-gold/30 active:scale-95"
          >
            <Icon className="h-5 w-5 transition-transform duration-300 group-hover:scale-110" />
          </a>
        </li>
      ))}
    </ul>
  );
}
