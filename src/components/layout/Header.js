"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, ClipboardList, Menu, Search } from "lucide-react";
import { useRef, useState } from "react";
import Logo from "@/components/common/Logo";
import { useEnquiry } from "@/context/EnquiryContext";
import { useUI } from "@/context/UIContext";
import { plural } from "@/lib/format";
import { mainNav } from "@/data/navigation";

const navText = "text-[0.98rem] min-[90rem]:text-[1.02rem] font-medium whitespace-nowrap";

function IconCount({ count }) {
  if (count === 0) return null;
  return (
    <span
      aria-hidden="true"
      className="absolute top-1 right-0.5 grid h-4.5 min-w-4.5 place-items-center rounded-full bg-chilli px-1 text-[0.7rem] leading-none font-semibold text-white"
    >
      {count > 99 ? "99+" : count}
    </span>
  );
}

function NavLink({ href, label, current, className = "" }) {
  return (
    <Link
      href={href}
      aria-current={current ? "page" : undefined}
      className={`${navText} relative py-3 transition-colors hover:text-chilli ${
        current
          ? "text-forest after:absolute after:inset-x-0 after:bottom-1.5 after:h-px after:bg-gold"
          : ""
      } ${className}`}
    >
      {label}
    </Link>
  );
}

/** Wide panel with a photo for each product category. */
function CategoryPanel({ items, onNavigate }) {
  return (
    <ul className="wrap grid grid-cols-4 gap-6 py-9 xl:gap-9">
      {items.map((item) => (
        <li key={item.href}>
          <Link href={item.href} onClick={onNavigate} className="group block">
            <div className="relative aspect-[5/4] overflow-hidden bg-cream-deep">
              <Image
                src={item.image}
                alt=""
                fill
                sizes="240px"
                quality={70}
                className="object-cover transition-transform duration-700 ease-glide group-hover:scale-105"
              />
            </div>
            <span className="mt-3.5 block font-serif text-[1.2rem] leading-tight text-forest transition-colors group-hover:text-chilli">
              {item.label}
            </span>
            <span className="mt-1.5 block text-[0.95rem] leading-snug text-ash">{item.text}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

function LinkPanel({ items, onNavigate }) {
  return (
    <ul className="py-2.5">
      {items.map((item) => (
        <li key={item.href}>
          <Link
            href={item.href}
            onClick={onNavigate}
            className="block px-5 py-2 transition-colors hover:bg-cream-deep hover:text-chilli"
          >
            {item.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}

/** A nav item with a dropdown. Opens on hover with a mouse, and by button with
 *  keyboard or touch. Escape or moving focus away closes it. */
function NavMenu({ item, current, isOpen, onOpen, onClose }) {
  const closeTimer = useRef(null);
  const hovered = useRef(false);
  const panelId = `menu-${item.label.toLowerCase().replace(/[^a-z]+/g, "-")}`;

  function handleEnter(event) {
    if (event.pointerType !== "mouse") return;
    clearTimeout(closeTimer.current);
    hovered.current = true;
    onOpen();
  }

  function handleLeave(event) {
    if (event.pointerType !== "mouse") return;
    hovered.current = false;
    closeTimer.current = setTimeout(onClose, 140);
  }

  const toggle = () => (isOpen && !hovered.current ? onClose() : onOpen());

  return (
    <li
      className={item.wide ? "" : "relative"}
      onPointerEnter={handleEnter}
      onPointerLeave={handleLeave}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) onClose();
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape") onClose();
      }}
    >
      {item.href ? (
        <span className="flex items-center">
          <NavLink href={item.href} label={item.label} current={current} />
          <button
            type="button"
            onClick={toggle}
            aria-expanded={isOpen}
            aria-controls={panelId}
            aria-label={`${item.label} menu`}
            className="-mr-1.5 grid h-9 w-6 place-items-center"
          >
            <ChevronDown aria-hidden="true" className={`size-4 transition-transform ${isOpen ? "rotate-180" : ""}`} />
          </button>
        </span>
      ) : (
        <button
          type="button"
          onClick={toggle}
          aria-expanded={isOpen}
          aria-controls={panelId}
          className={`${navText} flex items-center gap-1 py-3 transition-colors hover:text-chilli ${current ? "text-forest" : ""}`}
        >
          {item.label}
          <ChevronDown aria-hidden="true" className={`size-4 transition-transform ${isOpen ? "rotate-180" : ""}`} />
        </button>
      )}

      <div
        id={panelId}
        hidden={!isOpen}
        className={`absolute top-full animate-[toast-in_0.25s_var(--ease-glide)] border-gold bg-white shadow-soft ${
          item.wide ? "inset-x-0 border-y" : "-left-5 w-56 border"
        }`}
      >
        {item.wide ? (
          <CategoryPanel items={item.items} onNavigate={onClose} />
        ) : (
          <LinkPanel items={item.items} onNavigate={onClose} />
        )}
      </div>
    </li>
  );
}

export default function Header() {
  const pathname = usePathname();
  const { count: enquiryCount } = useEnquiry();
  const { openPanel } = useUI();
  const [openMenu, setOpenMenu] = useState(null);

  const isCurrent = ({ label, href }) => {
    if (href === "/") return pathname === "/";
    if (label === "Products")
      return pathname === "/products" || pathname.startsWith("/product/") || pathname.startsWith("/category/");
    if (label === "Recipes") return pathname.startsWith("/recipes") || pathname.startsWith("/journal");
    return pathname === href;
  };

  const iconButton = "relative grid size-11 place-items-center text-forest transition-colors hover:text-chilli";

  return (
    <header className="sticky top-0 z-40 border-b border-sand bg-cream">
      {/* Between lg and xl the menu takes a row of its own, so every label has room. */}
      <div className="mx-auto flex w-[min(100%-1.5rem,84rem)] items-center justify-between gap-x-1 sm:gap-x-3 lg:w-[min(100%-3rem,84rem)] lg:flex-wrap xl:h-19 xl:flex-nowrap xl:gap-x-5">
        <div className="flex h-17 items-center lg:h-16 xl:h-19">
          <button
            type="button"
            onClick={() => openPanel("menu")}
            aria-label="Open menu"
            className={`${iconButton} lg:hidden`}
          >
            <Menu aria-hidden="true" className="size-6" />
          </button>
          {/* The leaves make the logo top-heavy: its flag and name sit 9.5% below the box's
              middle. Lifting it by that much lines the name up with the menu, icons and button.
              Heights leave the leaf tips about 3px clear of the row top: 52/68, 48/64, 58/76. */}
          <Link href="/" aria-label="RANTHAM, home" className="flex px-1 py-1.5 lg:pl-0">
            <Logo loading="eager" className="h-13 w-auto -translate-y-[9.5%] lg:h-12 xl:h-14.5" />
          </Link>
        </div>

        <nav
          aria-label="Main"
          className="hidden lg:order-last lg:block lg:w-full lg:border-t lg:border-sand xl:order-none xl:w-auto xl:border-0"
        >
          <ul className="flex items-center justify-between xl:gap-5 min-[90rem]:gap-7">
            {mainNav.map((item) =>
              item.items ? (
                <NavMenu
                  key={item.label}
                  item={item}
                  current={isCurrent(item)}
                  isOpen={openMenu === item.label}
                  onOpen={() => setOpenMenu(item.label)}
                  onClose={() => setOpenMenu((open) => (open === item.label ? null : open))}
                />
              ) : (
                <li key={item.label}>
                  <NavLink href={item.href} label={item.label} current={isCurrent(item)} />
                </li>
              ),
            )}
          </ul>
        </nav>

        <div className="flex items-center">
          <button type="button" onClick={() => openPanel("search")} aria-label="Search" className={iconButton}>
            <Search aria-hidden="true" className="size-5.5" />
          </button>
          <button
            type="button"
            onClick={() => openPanel("enquiry")}
            aria-label={enquiryCount ? `Enquiry list, ${plural(enquiryCount, "item")}` : "Enquiry list"}
            className={iconButton}
          >
            <ClipboardList aria-hidden="true" className="size-5.5" />
            <IconCount count={enquiryCount} />
          </button>
          <Link href="/enquiry" className="btn btn-primary ml-2 hidden min-h-11 px-4 text-[0.95rem] whitespace-nowrap sm:inline-flex xl:ml-3 xl:px-6">
            Send Enquiry
          </Link>
        </div>
      </div>
    </header>
  );
}
