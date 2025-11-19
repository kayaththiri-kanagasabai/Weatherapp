"use client";

export default function LoginButton() {
  return (
    <a
      href="/auth/login"
      className="p-2 bg-blue-400 text-amber-100 text-2xl rounded-3xl px-6"
    >
      Log In
    </a>
  );
}