import { IconProp } from "@fortawesome/fontawesome-svg-core";
import {
  faFacebook,
  faInstagram,
  faLinkedin,
  faTwitter,
  faYoutube,
} from "@fortawesome/free-brands-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Link from "next/link";

import { Container } from "./Container";
import { Logo } from "./Logo";
import { Button } from "./ui/button";

type LinkProps = {
  label: string;
  href: string;
};

const LINKS: LinkProps[] = [
  { label: "About Us", href: "/about" },
  { label: "Contact Us", href: "/contact" },
  { label: "FAQ", href: "/faq" },
  { label: "Terms", href: "/terms" },
  { label: "Privacy", href: "/privacy" },
];

type SocialProps = {
  label: string;
  icon: IconProp;
};

const SOCIALS: SocialProps[] = [
  { label: "Facebook", icon: faFacebook },
  { label: "Instagram", icon: faInstagram },
  { label: "Twitter", icon: faTwitter },
  { label: "LinkedIn", icon: faLinkedin },
  { label: "YouTube", icon: faYoutube },
];

export const Footer = () => {
  return (
    <footer className="border-t border-t-slate-300 py-16 dark:border-t-slate-700">
      <Container className="grid justify-items-start gap-4 lg:grid-cols-[1fr_3fr] lg:gap-12">
        <Button
          variant={null}
          className="group px-1! text-primary-950 transition-colors hover:text-primary-600 dark:text-primary-50 dark:hover:text-primary-400"
          render={<Link href="/" scroll={false} />}
          nativeButton={false}
        >
          <Logo />
          <div className="text-xl font-bold uppercase">
            RENT
            <span className="font-light text-primary-600 transition-colors group-hover:text-primary-400 dark:text-primary-400 dark:group-hover:text-primary-600">
              IFUL
            </span>
          </div>
        </Button>
        <div className="flex w-full flex-col gap-12">
          <div className="flex flex-col justify-between gap-4 lg:flex-row">
            <ul className="flex flex-col gap-1">
              {LINKS.map((link, index) => (
                <li key={`link-${index}`}>
                  <Button
                    variant="link"
                    color="neutral"
                    render={<Link href={link.href} />}
                    nativeButton={false}
                  >
                    {link.label}
                  </Button>
                </li>
              ))}
            </ul>
            <div className="flex gap-2">
              {SOCIALS.map((social, index) => (
                <Button
                  key={`social-${index}`}
                  aria-label={social.label}
                  color="neutral"
                  shape="icon"
                >
                  <FontAwesomeIcon icon={social.icon} />
                </Button>
              ))}
            </div>
          </div>
          <span className="text-sm font-light text-slate-500">
            © RENTiful. All rights reserved.
          </span>
        </div>
      </Container>
    </footer>
  );
};
