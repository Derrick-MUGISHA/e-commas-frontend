import { FaXTwitter } from "react-icons/fa6";
import { IoLogoInstagram, IoLogoLinkedin } from "react-icons/io";
import { IoLogoFacebook } from "react-icons/io5";



export const quickLinks = [
    { name: "Home", link: "/" },
    { name: "Shop", link: "/shop" },
    { name: "Profile", link: "/profile" },
    { name: "Settings", link: "/settings" }
];

export const supportLinks = [
    { name: "Contact Us", link: "/contact" },
    { name: "FAQs", link: "/faq" },
    { name: "Privacy Policy", link: "/privacy" },
    { name: "Terms of Service", link: "/terms" }
];

export const socialLinks = [
    { name: "Facebook", icon: IoLogoFacebook, url: "https://facebook.com" },
    { name: "Instagram", icon: IoLogoInstagram, url: "https://instagram.com" },
    { name: "Twitter", icon: FaXTwitter, url: "https://x.com" },
    { name: "LinkedIn", icon: IoLogoLinkedin, url: "https://linkedin.com" }
];