"use client";
import React, { useEffect } from "react";
import Link from "next/link";

function DynamicTitle() {
  useEffect(() => {
    document.title = "Home | My Next.js App";
  }, []);

  return null;
}

export default function Page() {
  const buttons = [
    { label: "Ujian", href: "/ujian" },
    { label: "Gitup", href: "/Gitup" },
    { label: "Textbox", href: "/textbox" },
    { label: "Mobil", href: "/mobil" },
    { label: "Ujian Detail", href: "/ujian-detail" },
    { label: "Profile", href: "/profile" },
    { label: "Settings", href: "/settings" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/Porto" },
    { label: "Dashboard", href: "/dashboard" },
    { label: "Oleh Oleh", href: "/oleh_oleh" },
  ];

  return (
    <>
      <DynamicTitle />
      <main className="min-h-screen flex items-center justify-center bg-gray-50 p-6">
        <div className="w-full max-w-4xl">
          <h1 className="text-2xl font-semibold mb-6 text-center">Quick Links</h1>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
            {buttons.map((b) => (
              <Link
                key={b.href}
                href={b.href}
                className="block px-4 py-3 bg-cyan-600 text-white rounded-lg text-center hover:bg-cyan-700"
              >
                {b.label}
              </Link>
            ))}
          </div>
        </div>
      </main>
    </>
  );
}
