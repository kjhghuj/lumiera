"use client";

import { useState } from "react";
import Link from "next/link";
import { User, Package, MapPin, LogOut } from "lucide-react";

export default function AccountPage() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  if (!isLoggedIn) {
    return (
      <div className="pt-24 pb-16">
        <div className="max-w-md mx-auto px-6">
          <h1 className="font-serif text-4xl text-charcoal mb-8 text-center">
            My Account
          </h1>

          <div className="bg-white p-8 border border-gray-100">
            <h2 className="font-serif text-xl text-charcoal mb-6">Sign In</h2>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                // TODO: Implement Medusa auth
                setIsLoggedIn(true);
              }}
              className="space-y-4"
            >
              <div>
                <label className="block text-xs uppercase tracking-widest text-charcoal mb-2">
                  Email
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full border border-gray-200 px-4 py-3 focus:outline-none focus:border-charcoal"
                  required
                />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-widest text-charcoal mb-2">
                  Password
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full border border-gray-200 px-4 py-3 focus:outline-none focus:border-charcoal"
                  required
                />
              </div>
              <button
                type="submit"
                className="w-full bg-terracotta text-white py-4 uppercase tracking-widest text-xs font-bold hover:bg-terracotta-dark transition-colors"
              >
                Sign In
              </button>
            </form>

            <div className="mt-6 text-center">
              <Link
                href="#"
                className="text-sm text-charcoal-light hover:text-terracotta"
              >
                Forgot password?
              </Link>
            </div>

            <hr className="my-8 border-gray-100" />

            <div className="text-center">
              <p className="text-sm text-charcoal-light mb-4">
                Don&apos;t have an account?
              </p>
              <Link
                href="#"
                className="text-sm uppercase tracking-widest text-terracotta font-bold hover:underline"
              >
                Create Account
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-24 pb-16">
      <div className="max-w-[1200px] mx-auto px-6">
        <h1 className="font-serif text-4xl text-charcoal mb-8">My Account</h1>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="md:col-span-1">
            <nav className="space-y-2">
              <button className="w-full flex items-center gap-3 px-4 py-3 text-left bg-terracotta/10 text-terracotta">
                <User size={18} />
                <span className="text-sm">Profile</span>
              </button>
              <button className="w-full flex items-center gap-3 px-4 py-3 text-left text-charcoal hover:bg-gray-50">
                <Package size={18} />
                <span className="text-sm">Orders</span>
              </button>
              <button className="w-full flex items-center gap-3 px-4 py-3 text-left text-charcoal hover:bg-gray-50">
                <MapPin size={18} />
                <span className="text-sm">Addresses</span>
              </button>
              <button
                onClick={() => setIsLoggedIn(false)}
                className="w-full flex items-center gap-3 px-4 py-3 text-left text-charcoal-light hover:text-charcoal"
              >
                <LogOut size={18} />
                <span className="text-sm">Sign Out</span>
              </button>
            </nav>
          </div>

          {/* Content */}
          <div className="md:col-span-3">
            <div className="bg-white p-8 border border-gray-100">
              <h2 className="font-serif text-2xl text-charcoal mb-6">
                Profile Details
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs uppercase tracking-widest text-charcoal mb-2">
                    First Name
                  </label>
                  <input
                    type="text"
                    defaultValue="Guest"
                    className="w-full border border-gray-200 px-4 py-3 focus:outline-none focus:border-charcoal"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-widest text-charcoal mb-2">
                    Last Name
                  </label>
                  <input
                    type="text"
                    defaultValue="User"
                    className="w-full border border-gray-200 px-4 py-3 focus:outline-none focus:border-charcoal"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-xs uppercase tracking-widest text-charcoal mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    defaultValue={email || "guest@example.com"}
                    className="w-full border border-gray-200 px-4 py-3 focus:outline-none focus:border-charcoal"
                  />
                </div>
              </div>

              <button className="mt-6 bg-charcoal text-white px-8 py-3 uppercase tracking-widest text-xs font-bold hover:bg-charcoal/90 transition-colors">
                Save Changes
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
