import type { Metadata } from "next";
import CaraKerjaExperience from "./cara-kerja-experience";

export const metadata: Metadata = {
  title: "Cara Kerja DiTapAja",
  description: "Lihat bagaimana kartu NFC dan QR DiTapAja menghubungkan pelanggan ke halaman ulasan bisnismu.",
  alternates: { canonical: "/cara-kerja" },
};

export default function CaraKerjaPage() {
  return <CaraKerjaExperience />;
}
