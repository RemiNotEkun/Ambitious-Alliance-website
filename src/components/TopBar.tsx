import Link from "next/link";
import {
  ChatIcon,
  ClockIcon,
  FacebookIcon,
  LinkedinIcon,
  MailIcon,
  XIcon,
} from "./icons";

export default function TopBar() {
  return (
    <div className="hidden h-8 md:block">
      <div className="mx-auto flex h-full max-w-[1200px] items-center justify-between px-6 text-xs text-ink/70">
        <div className="flex items-center gap-4">
          {/* TODO: real social links */}
          <a href="#" aria-label="Facebook" className="transition-colors hover:text-brand">
            <FacebookIcon className="h-3.5 w-3.5" />
          </a>
          <a href="#" aria-label="X" className="transition-colors hover:text-brand">
            <XIcon className="h-3.5 w-3.5" />
          </a>
          <a href="#" aria-label="LinkedIn" className="transition-colors hover:text-brand">
            <LinkedinIcon className="h-3.5 w-3.5" />
          </a>
        </div>

        <div className="flex items-center gap-6">
          {/* TODO: point Support Chat at WhatsApp or a real chat link */}
          <Link href="/contact" className="flex items-center gap-1.5 transition-colors hover:text-brand">
            <ChatIcon className="h-3.5 w-3.5 text-brand" />
            Support Chat
          </Link>
          <a
            href="mailto:hello@ambitiousalliance.com"
            className="flex items-center gap-1.5 transition-colors hover:text-brand"
          >
            <MailIcon className="h-3.5 w-3.5 text-brand" />
            hello@ambitiousalliance.com
          </a>
          {/* TODO: confirm real working hours */}
          <span className="flex items-center gap-1.5">
            <ClockIcon className="h-3.5 w-3.5 text-brand" />
            Mon - Fri: 09:00 - 18:00
          </span>
        </div>
      </div>
    </div>
  );
}