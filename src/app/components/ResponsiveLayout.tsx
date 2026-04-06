import { useState } from "react";
import { Sidebar } from "./Sidebar";
import { Outlet } from "react-router";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { AddTransactionModal } from "./AddTransactionModal";

export default function ResponsiveLayout() {
  const [open, setOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <div className="relative flex h-screen w-full overflow-hidden bg-gray-50 dark:bg-black transition-colors duration-500">

        {/* 🌈 Background Gradient Blobs (Glass Effect Core) */}
        <div className="pointer-events-none absolute top-0 left-1/4 w-96 h-96 bg-indigo-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="pointer-events-none absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="pointer-events-none absolute top-1/2 right-0 w-96 h-96 bg-pink-500/10 rounded-full blur-3xl animate-pulse delay-2000"></div>

        {/* Desktop Sidebar */}
        <div className="hidden md:flex z-10">
          <Sidebar />
        </div>

        {/* Mobile Sidebar */}
        {open && (
          <div className="fixed inset-0 z-[999]">
            <div
              className="absolute inset-0 bg-black/40 backdrop-blur-sm"
              onClick={() => setOpen(false)}
            />
            <div className="absolute left-0 top-0 h-full w-64 bg-white/10 dark:bg-white/5 backdrop-blur-xl border-r border-white/20 shadow-xl">
              <Sidebar />
            </div>
          </div>
        )}

        {/* Main Content */}
        <div className="flex-1 flex flex-col w-full overflow-x-hidden z-10">

          {/* Mobile Top Bar */}
          <div className="md:hidden flex items-center justify-between px-4 py-3 border-b border-black/10 dark:border-white/10 backdrop-blur-md bg-white/30 dark:bg-white/5">
            <button
              onClick={() => setOpen(true)}
              className="text-gray-900 dark:text-white text-2xl"
            >
              ☰
            </button>
            <h1 className="text-gray-900 dark:text-white font-semibold text-lg">
              Dashboard
            </h1>
            <div />
          </div>

          {/* Header (Glass) */}
          <div className="px-4 md:px-6 pt-4">
            <div className="rounded-2xl backdrop-blur-xl bg-white/40 dark:bg-white/5 border border-white/30 dark:border-white/10 shadow-lg">
              <Header onAddTransaction={() => setIsModalOpen(true)} />
            </div>
          </div>

          {/* Page Content */}
          <div className="flex-1 overflow-y-auto p-4 md:p-6">
            <div className="rounded-2xl backdrop-blur-xl bg-white/40 dark:bg-white/5 border border-white/30 dark:border-white/10 shadow-lg p-4 md:p-6">
              <Outlet />
            </div>
          </div>

          {/* Footer */}
          <div className="px-4 md:px-6 pb-4">
            <div className="rounded-2xl backdrop-blur-xl bg-white/40 dark:bg-white/5 border border-white/30 dark:border-white/10 shadow-lg">
              <Footer />
            </div>
          </div>
        </div>
      </div>

      {/* Modal */}
      <AddTransactionModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </>
  );
}