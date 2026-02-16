"use client";
import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#bfc3d6] flex items-center justify-center">
      <div className="max-w-6xl w-full px-10 flex items-center justify-between">

        {/* LEFT CONTENT */}
        <div className="max-w-xl">
          <h1 className="text-5xl font-bold text-[#1f2937] leading-tight mb-6">
            Manage your <span className="text-[#4b4b8f]">users</span>,<br />
            control your <span className="text-[#4b4b8f]">system</span>
          </h1>

          <p className="text-gray-600 text-lg mb-8">
            A powerful and secure user management system to create, update,
            monitor users, manage roles, and maintain system access efficiently.
          </p>

          <div className="flex gap-4">
            <Link
              href="/register"
              className="px-8 py-3 rounded-full bg-[#4b4b8f] text-white font-medium shadow-md hover:opacity-90 transition"
            >
              Get Started
            </Link>

            <Link
              href="/login"
              className="px-8 py-3 rounded-full border border-[#4b4b8f] text-[#4b4b8f] font-medium hover:bg-[#4b4b8f]/10 transition"
            >
              Login
            </Link>
          </div>
        </div>

        {/* RIGHT IMAGE */}
        <div className="relative">
          <Image
            src="/landingimage.png"
            alt="User Management Illustration"
            width={420}
            height={420}
            priority
          />
        </div>

      </div>
    </div>
  );
}
