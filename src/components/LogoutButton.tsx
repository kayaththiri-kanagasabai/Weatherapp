"use client";

export default function LogoutButton() {
  return (
    <a
      href="/auth/logout"
      className="bg-blue-900 text-blue-50 rounded-4xl px-5 p-3 hover:bg-blue-800"
    >
      Log Out
    </a>
  );
}