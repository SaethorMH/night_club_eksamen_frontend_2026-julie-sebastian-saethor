"use client";
import Link from "next/link";
import Logo from "./Logo";
import { motion } from "motion/react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { FaX } from "react-icons/fa6";
import { GiHamburgerMenu } from "react-icons/gi";
 /* AI hjalp med hvordan man kan bruge Image komponenten i motion*/
const MotionImage = motion.create(Image);

const links = [
  { href: "/", label: "Home", isActive: (p: string) => p === "/" },
  {
    href: "/events/",
    label: "Events",
    isActive: (p: string) => p.startsWith("/events"),
  },
  {
    href: "/booktable/",
    label: "Book table",
    isActive: (p: string) => p.startsWith("/booktable"),
  },
  {
    href: "/contact/",
    label: "Contact us",
    isActive: (p: string) => p.startsWith("/contact"),
  },
];

export default function Header() {
  const currentPath = usePathname();

  const [hovered, setHovered] = useState<string | null>(null);

  const activeHref = links.find((l) => l.isActive(currentPath))?.href ?? null;
  const underlineAt = hovered ?? activeHref;

  return (
    <div className="bg-(--pink) grid grid-cols-subgrid sticky top-0 col-[full] z-50">
      <header className="cornerShape @container grid-cols-subgrid col-[full]  bg-(--black) py-3 border-t-2 border-b-2 h-31 border-border-header ">
        <article className=" flex justify-evenly col-[content] h-full place-items-center gap-8  ">
          <Logo />

          <button
            popoverTarget="popover"
            className="@3xl:hidden cursor-pointer "
          >
            <GiHamburgerMenu className="size-10" />
          </button>
          <div
            id="popover"
            popover="auto"
            onClick={(e) => e.currentTarget.hidePopover()}
            className=" backdrop:bg-(--black)/70 bg-transparent w-screen h-screen open:text-center"
          >
            <button popoverTarget="popover" popoverTargetAction="hide">
              <FaX className="size-5 text-(--white:) absolute top-0 right-10 mt-4 cursor-pointer" />
            </button>
            <nav className="grid grid-cols-1 gap-7 mt-10 text-2xl cursor-pointer">
              <Link href={"/"}>Home</Link>
              <Link href={"/events"}>Events</Link>
              <Link href={"/booktable"}>Book Table</Link>
              <Link href={"/contact"}>Contact us</Link>
            </nav>
          </div>

          <nav
            className="hidden @3xl:flex justify-evenly place-items-center gap-10 uppercase "
            onMouseLeave={() => setHovered(null)}
          >
            {links.map((link) => {
              const active = link.isActive(currentPath);
              return (
                <div
                  key={link.href}
                  className="relative text-[24px]"
                  onMouseEnter={() => setHovered(link.href)}
                >
                  <RollingLink
                    href={link.href}
                    ariacurrent={active ? true : undefined}
                  >
                    {link.label}
                  </RollingLink>

                  {underlineAt === link.href && (
                    <motion.div
                      layoutId="nav-underline"
                      className="absolute inset-x-0 mx-auto "
                      transition={{
                        type: "spring",
                        stiffness: 1000,
                        damping: 200,
                      }}
                    >
                      <MotionImage
                        src="/assets/bottom_line_slider/bottom_line2.png"
                        width={200}
                        height={100}
                        alt="slider"
                        className="absolute mx-auto "
                      />
                    </motion.div>
                  )}
                </div>
              );
            })}
          </nav>
        </article>
      </header>
    </div>
  );
}

const RollingLink = ({
  children,
  href,
  ariacurrent,
}: {
  children: string;
  href: string;
  ariacurrent?: boolean;
}) => {
  const duration = 0.25;
  const stagger = 0.025;

  return (
    <>
      <motion.a
        initial="initial"
        whileHover="hovering"
        href={href}
        className="relative block overflow-hidden whitespace-pre "
      >
        <div>
          {children.split("").map((letter, index) => {
            return (
              <motion.span
                variants={{
                  initial: {
                    y: 0,
                    color: ariacurrent ? "var(--pink)" : "currentcolor",
                  },
                  hovering: { y: "-100%", color: "var(--pink)" },
                }}
                transition={{
                  duration: duration,
                  ease: "easeInOut",
                  delay: stagger * index,
                }}
                className="inline-block"
                key={index}
              >
                {letter}
              </motion.span>
            );
          })}
        </div>

        <div className="absolute inset-0  ">
          {children.split("").map((letter, index) => {
            return (
              <motion.span
                variants={{
                  initial: { y: "100%" },
                  hovering: { y: 0, color: "var(--pink)" },
                }}
                transition={{
                  duration: duration,
                  ease: "easeInOut",
                  delay: stagger * index,
                }}
                className="inline-block"
                key={index}
              >
                {letter}
              </motion.span>
            );
          })}
        </div>
      </motion.a>
    </>
  );
};
