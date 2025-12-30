"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { FOOTER_LINKS, SOCIAL_LINKS } from "@/config/links";
import { BlurImage } from "@/components/blur-image";
import Logo from "@/images/Slogo.png";

export function Footer() {
    const [year, setYear] = useState(0);

    useEffect(() => {
        setYear(new Date().getFullYear());
    }, []);

    return (
        <footer className="border-t bg-muted/30 pt-16 pb-8">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
                    {/* Brand Info */}
                    <div className="space-y-4">
                        <Link href="/" className="flex items-center gap-2 group">
                            <div className="relative size-10 overflow-hidden rounded-full border border-border shadow-xs transition-transform group-hover:scale-110">
                                <BlurImage
                                    src={Logo}
                                    alt="Saikrishna's logo"
                                    size="full"
                                    className="object-cover"
                                />
                            </div>
                            <span className="font-bold text-xl">{siteConfig.name}</span>
                        </Link>
                        <p className="text-muted-foreground text-sm max-w-xs">
                            {siteConfig.description}
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div className="grid grid-cols-2 gap-8">
                        {FOOTER_LINKS.map((section) => (
                            <div key={section.id} className="space-y-4">
                                <h3 className="text-sm font-semibold uppercase tracking-wider">
                                    {section.id === 1 ? "Resources" : "Social"}
                                </h3>
                                <ul className="space-y-2">
                                    {section.links.map((link) => (
                                        <li key={link.text}>
                                            <Link
                                                href={link.href}
                                                className="text-muted-foreground hover:text-foreground text-sm transition-colors"
                                            >
                                                {link.text}
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>

                    {/* Connect */}
                    <div className="space-y-4">
                        <h3 className="text-sm font-semibold uppercase tracking-wider">Connect</h3>
                        <div className="flex gap-4">
                            {SOCIAL_LINKS.map((link) => {
                                const Icon = link.icon;
                                return (
                                    <Link
                                        key={link.title}
                                        href={link.href}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="size-10 flex items-center justify-center rounded-full border border-border hover:bg-foreground hover:text-background transition-all"
                                        title={link.title}
                                    >
                                        <Icon className="size-5" />
                                    </Link>
                                );
                            })}
                        </div>
                    </div>
                </div>

                <div className="border-t pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
                    <p className="text-xs text-muted-foreground">
                        © {year !== 0 ? year : ""} {siteConfig.name}. All rights reserved.
                    </p>
                    <p className="text-xs text-muted-foreground">
                        Built with Next.js, Tailwind CSS, and Framer Motion.
                    </p>
                </div>
            </div>
        </footer>
    );
}
