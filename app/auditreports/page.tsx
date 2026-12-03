import Link from "next/link";
import { Download, Eye } from "lucide-react";
import Navbar from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { VercelCard } from "@/components/ui/vercel-card";
import { auditReports } from "@/lib/data";

export const metadata = { title: "Audit Reports | Punarjjani" };

export default function AuditReports() {
  return (
    <>
      <Navbar />
      <section className="py-20 text-accent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl font-extrabold uppercase text-primary mb-6 text-center tracking-wider">
            {auditReports.heading}
          </h1>
          <p className="text-lg text-gray-700 text-center max-w-2xl mx-auto mb-16">
            {auditReports.description}
          </p>

          <div className="space-y-12">
            {auditReports.reports.map((report) => (
              <VercelCard key={report.href} className="w-full p-6 sm:p-8">
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                  <h2 className="text-2xl font-bold text-accent text-center sm:text-left">
                    {report.title}
                  </h2>
                  <div className="flex gap-3">
                    <Link
                      href={report.href}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Button variant="outline" className="px-6 py-4">
                        View
                        <Eye className="ml-2 h-4 w-4" />
                      </Button>
                    </Link>
                    <a href={report.href} download>
                      <Button className="px-6 py-4">
                        Download
                        <Download className="ml-2 h-4 w-4" />
                      </Button>
                    </a>
                  </div>
                </div>
              </VercelCard>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
