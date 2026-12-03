import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { trust } from "@/lib/data";
import { Button } from "@/components/ui/button";

export default function Trust() {
  return (
    <section id="trust" className="py-20 text-accent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-5xl font-extrabold uppercase text-primary mb-6 tracking-wider">
          {trust.heading}
        </h2>
        <p className="text-lg text-gray-700 max-w-2xl mx-auto mb-10">
          {trust.subHeading}
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          {trust.links.map((link, idx) => (
            <Link key={link.href} href={link.href}>
              <Button
                variant={idx === 0 ? "default" : "outline"}
                className="px-6 sm:px-8 md:px-10 py-4 text-lg"
              >
                {link.label}
                {idx === 0 && <ArrowRight className="ml-2 h-4 w-4" />}
              </Button>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
