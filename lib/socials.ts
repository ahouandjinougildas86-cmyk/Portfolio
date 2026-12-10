import type { IconType } from "react-icons";
import { FaEnvelope, FaGithub, FaLinkedinIn, FaWhatsapp } from "react-icons/fa";

export type Social = { label: string; href: string; Icon: IconType };

export const socials: Social[] = [
  { label: "LinkedIn", href: "https://bj.linkedin.com/in/gildas-gb%C3%A8lidji-ahouandjinou-a8634638b", Icon: FaLinkedinIn },
  { label: "GitHub", href: "https://github.com/ahouandjinougildas86-cmyk", Icon: FaGithub },
  { label: "WhatsApp", href: "https://wa.me/22967717432", Icon: FaWhatsapp },
  { label: "Email", href: "mailto:ahouandjinougildas86@gmail.com", Icon: FaEnvelope },
];