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

export const Footer = () => {
  return (
    <footer className="border-t border-t-slate-200 py-16 dark:border-t-slate-800">
      <Container className="grid justify-items-start gap-4 lg:grid-cols-[1fr_3fr] lg:gap-12">
        <Button
          variant={null}
          className="group text-primary-950 transition-colors hover:text-primary-600"
          render={<Link href="/" scroll={false} />}
          nativeButton={false}
        >
          <Logo />
          <div className="text-xl font-bold uppercase">
            RENT
            <span className="font-light text-primary-600 transition-colors group-hover:text-primary-400">
              IFUL
            </span>
          </div>
        </Button>
        <div className="flex w-full flex-col gap-12">
          <div className="flex flex-col justify-between gap-4 lg:flex-row">
            <ul className="flex flex-col">
              <li>
                <Button
                  variant="link"
                  color="neutral"
                  render={<Link href="/about" />}
                  nativeButton={false}
                >
                  About Us
                </Button>
              </li>
              <li>
                <Button
                  variant="link"
                  color="neutral"
                  render={<Link href="/contact" />}
                  nativeButton={false}
                >
                  Contact Us
                </Button>
              </li>
              <li>
                <Button
                  variant="link"
                  color="neutral"
                  render={<Link href="/faq" />}
                  nativeButton={false}
                >
                  FAQ
                </Button>
              </li>
              <li>
                <Button
                  variant="link"
                  color="neutral"
                  render={<Link href="/terms" />}
                  nativeButton={false}
                >
                  Terms
                </Button>
              </li>
              <li>
                <Button
                  variant="link"
                  color="neutral"
                  render={<Link href="/privacy" />}
                  nativeButton={false}
                >
                  Privacy
                </Button>
              </li>
            </ul>
            <div className="flex gap-4">
              <Button aria-label="Facebook" color="neutral" shape="icon">
                <FontAwesomeIcon icon={faFacebook} className="h-6 w-6" />
              </Button>
              <Button aria-label="Instagram" color="neutral" shape="icon">
                <FontAwesomeIcon icon={faInstagram} className="h-6 w-6" />
              </Button>
              <Button aria-label="Twitter" color="neutral" shape="icon">
                <FontAwesomeIcon icon={faTwitter} className="h-6 w-6" />
              </Button>
              <Button aria-label="Linkedin" color="neutral" shape="icon">
                <FontAwesomeIcon icon={faLinkedin} className="h-6 w-6" />
              </Button>
              <Button aria-label="Youtube" color="neutral" shape="icon">
                <FontAwesomeIcon icon={faYoutube} className="h-6 w-6" />
              </Button>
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
