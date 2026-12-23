import type { ComponentPropsWithoutRef, ComponentType } from "react";
import type { IconProps } from "@solar-icons/react/lib/types";
// Solar icons (https://solar-icons.dev), imported one file each so only these icons are bundled.
import { AltArrowDownIcon } from "@solar-icons/react/linear/alt-arrow-down";
import { ArrowRightIcon } from "@solar-icons/react/linear/arrow-right";
import { CheckIcon } from "@solar-icons/react/linear/check";
import { ClockCircleIcon } from "@solar-icons/react/linear/clock-circle";
import { CloseIcon } from "@solar-icons/react/linear/close";
import { HamburgerMenuIcon } from "@solar-icons/react/linear/hamburger-menu";
import { LetterIcon } from "@solar-icons/react/linear/letter";
import { MapPointIcon } from "@solar-icons/react/linear/map-point";
import { PhoneIcon } from "@solar-icons/react/linear/phone";
import { RoutingIcon } from "@solar-icons/react/linear/routing";
import { PauseIcon } from "@solar-icons/react/bold/pause";
import { PlayIcon } from "@solar-icons/react/bold/play";
import { StarIcon } from "@solar-icons/react/bold/star";

type P = ComponentPropsWithoutRef<"svg">;

/**
 * Wraps a Solar icon so it keeps the site's icon API: `width` / `height` set the size
 * (Solar ignores those and uses `size`), default 20px, colour from `currentColor`.
 */
function solar(Icon: ComponentType<IconProps>) {
  function SolarIcon({ width, height, ...rest }: P) {
    return <Icon size={Number(width ?? height ?? 20)} {...rest} />;
  }
  return SolarIcon;
}

export const ArrowRight = solar(ArrowRightIcon);
export const ChevronDown = solar(AltArrowDownIcon);
export const Phone = solar(PhoneIcon);
export const Mail = solar(LetterIcon);
export const Pin = solar(MapPointIcon);
export const Check = solar(CheckIcon);
export const Cross = solar(CloseIcon);
export const Menu = solar(HamburgerMenuIcon);
export const Clock = solar(ClockCircleIcon);
export const Route = solar(RoutingIcon);
export const Star = solar(StarIcon);
export const Play = solar(PlayIcon);
export const Pause = solar(PauseIcon);

/*
 * Brand logos. Solar has no brand icons, so these stay as the official marks drawn inline.
 */
export const WhatsApp = (p: P) => (
  <svg width={20} height={20} viewBox="0 0 24 24" fill="currentColor" aria-hidden {...p}>
    <path d="M17.5 14.4c-.3-.1-1.7-.8-2-.9-.3-.1-.5-.1-.7.1l-.9 1.2c-.2.2-.3.2-.6.1a7.6 7.6 0 0 1-3.8-3.3c-.3-.5.3-.5.8-1.6.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6a1.1 1.1 0 0 0-.8.4 3.4 3.4 0 0 0-1 2.5 5.9 5.9 0 0 0 1.2 3.1 13.4 13.4 0 0 0 5.2 4.6c1.9.8 2.7.9 3.6.7a3.1 3.1 0 0 0 2-1.4 2.5 2.5 0 0 0 .2-1.4c-.1-.1-.3-.2-.5-.3ZM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.3a8.3 8.3 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.3 8.3 0 1 1 12 20.3Z" />
  </svg>
);

export const SocialIcon = ({ name, ...p }: P & { name: string }) => {
  const props = { width: 18, height: 18, viewBox: "0 0 24 24", fill: "currentColor", "aria-hidden": true, ...p };
  switch (name) {
    case "Instagram":
      return (
        <svg {...props}><path d="M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10Zm0 8.2a3.2 3.2 0 1 1 0-6.4 3.2 3.2 0 0 1 0 6.4ZM17.3 5.5a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4ZM21.9 7.6a6.4 6.4 0 0 0-1.7-4.6 6.4 6.4 0 0 0-4.6-1.7C13.8 1.2 10.2 1.2 8.4 1.3A6.4 6.4 0 0 0 3.8 3a6.4 6.4 0 0 0-1.7 4.6c-.1 1.8-.1 7.4 0 9.2A6.4 6.4 0 0 0 3.8 21a6.4 6.4 0 0 0 4.6 1.7c1.8.1 7.4.1 9.2 0a6.4 6.4 0 0 0 4.6-1.7 6.4 6.4 0 0 0 1.7-4.6c.1-1.8.1-7.4 0-9.2Zm-2.3 11.2a3.2 3.2 0 0 1-1.8 1.8c-1.3.5-4.3.4-5.8.4s-4.5.1-5.8-.4a3.2 3.2 0 0 1-1.8-1.8c-.5-1.3-.4-4.3-.4-5.8s-.1-4.5.4-5.8a3.2 3.2 0 0 1 1.8-1.8c1.3-.5 4.3-.4 5.8-.4s4.5-.1 5.8.4a3.2 3.2 0 0 1 1.8 1.8c.5 1.3.4 4.3.4 5.8s.1 4.5-.4 5.8Z" /></svg>
      );
    case "YouTube":
      return (
        <svg {...props}><path d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12a31 31 0 0 0 .5 4.8 3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.8 31 31 0 0 0-.5-4.8ZM9.7 15V9l5.8 3Z" /></svg>
      );
    case "Facebook":
      return (
        <svg {...props}><path d="M14 8.5V6.6c0-.9.2-1.4 1.6-1.4h1.9V1.6h-3c-3.4 0-4.4 1.6-4.4 4.6v2.3H7.5V12h2.6v10.4h3.9V12h2.9l.4-3.5Z" /></svg>
      );
    case "X":
      return (
        <svg {...props}><path d="M17.8 2.5h3.3l-7.2 8.2 8.5 10.8h-6.6l-5.2-6.6-5.9 6.6H1.4l7.7-8.8L1 2.5h6.8l4.7 6Zm-1.2 17h1.8L7.5 4.3H5.6Z" /></svg>
      );
    case "Pinterest":
      return (
        <svg {...props}><path d="M12 1.5a10.5 10.5 0 0 0-3.8 20.3c-.1-.8-.2-2.1 0-3l1.2-5.2s-.3-.6-.3-1.6c0-1.5.9-2.6 2-2.6.9 0 1.4.7 1.4 1.5 0 .9-.6 2.3-.9 3.6-.3 1.1.5 2 1.6 2 1.9 0 3.4-2 3.4-5 0-2.6-1.9-4.4-4.5-4.4a4.7 4.7 0 0 0-4.9 4.7c0 .9.4 1.9.8 2.5a.3.3 0 0 1 .1.3l-.3 1.2c0 .2-.2.3-.4.2-1.4-.7-2.3-2.7-2.3-4.4 0-3.6 2.6-6.9 7.5-6.9 3.9 0 7 2.8 7 6.6 0 3.9-2.5 7.1-5.9 7.1-1.2 0-2.3-.6-2.6-1.3l-.7 2.7c-.3 1-1 2.2-1.4 3A10.5 10.5 0 1 0 12 1.5Z" /></svg>
      );
    default:
      return null;
  }
};
