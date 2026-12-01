import React from "react";
import { ChevronRight, Home } from "lucide-react";
import { BreadcrumbSchema } from "./JsonLd";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
}

export default function Breadcrumbs({ items }: BreadcrumbsProps) {
  const schemaItems = [
    { name: "Home", url: "https://kodeproductions.in" },
    ...items.map((it) => ({
      name: it.label,
      url: it.href ? `https://kodeproductions.in${it.href}` : "https://kodeproductions.in",
    })),
  ];

  return (
    <>
      <BreadcrumbSchema items={schemaItems} />
      <nav aria-label="Breadcrumb" className="py-3">
        <ol className="flex items-center flex-wrap gap-1.5 text-xs font-mono text-zinc-400">
          <li className="flex items-center">
            <a
              href="/"
              className="flex items-center py-1.5 hover:text-white transition-colors"
              aria-label="Home"
            >
              <Home className="w-3.5 h-3.5 mr-1 text-[#703fed]" />
              <span>Home</span>
            </a>
          </li>

          {items.map((item, index) => {
            const isLast = index === items.length - 1;
            return (
              <li key={index} className="flex items-center">
                <ChevronRight className="w-3.5 h-3.5 text-zinc-600 mx-1 shrink-0" />
                {item.href && !isLast ? (
                  <a
                    href={item.href}
                    className="py-1.5 hover:text-white transition-colors"
                  >
                    {item.label}
                  </a>
                ) : (
                  <span className="text-[#bfaeff] font-medium truncate max-w-[200px] sm:max-w-none">
                    {item.label}
                  </span>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}

