"use client";

import { Eye, EyeOff, Lock, Mail, UserRound } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const MIN_PASSWORD_LENGTH = 8;

const inputClass =
  "h-11 w-full rounded-xl border border-slate-200 bg-white pl-10 pr-3 text-sm text-slate-900 shadow-sm transition-colors placeholder:text-slate-400 hover:border-blue-200 focus:border-blue-300 focus:outline-none focus:ring-2 focus:ring-blue-600/20";
const iconClass =
  "pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400";
const labelClass = "mb-1.5 block text-sm font-medium text-slate-700";

function Signup() {
  const [formData, setFormData] = React.useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
  });
  const [showPassword, setShowPassword] = React.useState(false);
  const [submitting, setSubmitting] = React.useState(false);
  const [error, setError] = React.useState("");

  const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      // TODO: call your register API here, then redirect (e.g. router.push("/login")).
    } catch {
      setError("We couldn't create your account. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (error) setError("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="mx-auto mt-8 w-full rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:w-[420px] sm:p-8"
    >
      <div className="flex justify-center">
        <Image
          src="/logo-icon.png"
          width={512}
          height={512}
          alt={"Logo Icon"}
          className="w-16 h-auto"
        />
      </div>

      <h1 className="mt-6 text-center text-2xl font-semibold tracking-tight text-slate-900">
        Create your account
      </h1>
      <p className="mt-1 text-center text-sm text-slate-500">
        Sign up to start booking your stay
      </p>

      {error && (
        <p
          role="alert"
          className="mt-5 rounded-xl border border-red-100 bg-red-50 px-3 py-2.5 text-sm text-red-700"
        >
          {error}
        </p>
      )}

      <div className="mt-6 space-y-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="firstName" className={labelClass}>
              First name
            </label>
            <div className="relative">
              <UserRound className={iconClass} aria-hidden="true" />
              <input
                id="firstName"
                type="text"
                name="firstName"
                placeholder="John"
                autoComplete="given-name"
                className={inputClass}
                value={formData.firstName}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div>
            <label htmlFor="lastName" className={labelClass}>
              Last name
            </label>
            <div className="relative">
              <UserRound className={iconClass} aria-hidden="true" />
              <input
                id="lastName"
                type="text"
                name="lastName"
                placeholder="Doe"
                autoComplete="family-name"
                className={inputClass}
                value={formData.lastName}
                onChange={handleChange}
                required
              />
            </div>
          </div>
        </div>

        <div>
          <label htmlFor="email" className={labelClass}>
            Email
          </label>
          <div className="relative">
            <Mail className={iconClass} aria-hidden="true" />
            <input
              id="email"
              type="email"
              name="email"
              placeholder="you@example.com"
              autoComplete="email"
              className={inputClass}
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>
        </div>

        <div>
          <label htmlFor="password" className={labelClass}>
            Password
          </label>
          <div className="relative">
            <Lock className={iconClass} aria-hidden="true" />
            <input
              id="password"
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder="Create a password"
              autoComplete="new-password"
              minLength={MIN_PASSWORD_LENGTH}
              aria-describedby="password-hint"
              className={`${inputClass} pr-11`}
              value={formData.password}
              onChange={handleChange}
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword((v) => !v)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              aria-pressed={showPassword}
              className="absolute right-2 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            >
              {showPassword ? (
                <EyeOff className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Eye className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
          <p id="password-hint" className="mt-1.5 text-xs text-slate-500">
            At least {MIN_PASSWORD_LENGTH} characters.
          </p>
        </div>
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="mt-6 h-11 w-full rounded-xl bg-blue-600 text-sm font-medium text-white shadow-sm transition-colors hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {submitting ? "Creating account…" : "Sign up"}
      </button>

      <p className="mt-5 text-center text-sm text-slate-500">
        Already have an account?{" "}
        <Link
          href="/login"
          className="font-medium text-blue-600 transition-colors hover:text-blue-700 hover:underline"
        >
          Log in
        </Link>
      </p>
    </form>
  );
}

export default Signup;
