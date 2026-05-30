"use client";

import { useState } from "react";
import { Settings, User, Bell, Shield, Palette, Globe, Save } from "lucide-react";
import { useI18n } from "@/components/providers/I18nProvider";

export default function SettingsPage() {
  const { t } = useI18n();
  const [name, setName] = useState("Budi");
  const [email, setEmail] = useState("budi@mulaidulu.id");
  const [notifications, setNotifications] = useState(true);
  const [marketingEmails, setMarketingEmails] = useState(false);

  return (
    <div className="space-y-8 pb-12">
      <div>
        <h1 className="text-3xl font-bold mb-2 flex items-center gap-3">
          <Settings className="w-8 h-8 text-primary" />
          {t("sidebar.settings")}
        </h1>
        <p className="text-text-muted"> Kelola akun dan preferensi aplikasi Anda.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Sidebar Nav (Desktop) */}
        <div className="md:col-span-1 space-y-2">
          <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl bg-primary/10 text-primary font-medium border border-primary/20">
            <User size={18} /> Profil Akun
          </button>
          <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-text-muted hover:bg-surface hover:text-foreground transition-colors font-medium border border-transparent">
            <Bell size={18} /> Notifikasi
          </button>
          <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-text-muted hover:bg-surface hover:text-foreground transition-colors font-medium border border-transparent">
            <Shield size={18} /> Keamanan
          </button>
          <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-text-muted hover:bg-surface hover:text-foreground transition-colors font-medium border border-transparent">
            <Palette size={18} /> Tampilan
          </button>
        </div>

        {/* Content */}
        <div className="md:col-span-2 space-y-6">
          {/* Section: Profil */}
          <div className="p-6 rounded-2xl bg-surface border border-border-subtle shadow-sm space-y-6">
            <h3 className="text-lg font-bold">Profil Akun</h3>
            <div className="grid grid-cols-1 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-text-muted">Nama Lengkap</label>
                <input 
                  type="text" 
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-background border border-border-subtle focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-text-muted">Email</label>
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-background border border-border-subtle focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                />
              </div>
            </div>
          </div>

          {/* Section: Notifikasi */}
          <div className="p-6 rounded-2xl bg-surface border border-border-subtle shadow-sm space-y-6">
            <h3 className="text-lg font-bold">Notifikasi</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Notifikasi Aplikasi</p>
                  <p className="text-sm text-text-muted">Terima update radar ekonomi dan tips investasi.</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" checked={notifications} onChange={() => setNotifications(!notifications)} className="sr-only peer" />
                  <div className="w-11 h-6 bg-border-subtle peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                </label>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Email Pemasaran</p>
                  <p className="text-sm text-text-muted">Terima penawaran eksklusif dan berita terbaru.</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" checked={marketingEmails} onChange={() => setMarketingEmails(!marketingEmails)} className="sr-only peer" />
                  <div className="w-11 h-6 bg-border-subtle peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                </label>
              </div>
            </div>
          </div>

          <div className="flex justify-end">
            <button className="flex items-center gap-2 bg-primary hover:bg-blue-600 text-white px-6 py-2.5 rounded-xl font-bold transition-colors shadow-lg shadow-primary/20">
              <Save size={18} /> Simpan Perubahan
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
