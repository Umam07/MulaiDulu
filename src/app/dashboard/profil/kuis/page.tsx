import { ProfilingWizard } from "@/components/modules/profil/ProfilingWizard";

export default function KuisPage() {
  return (
    <div className="pb-12">
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold mb-3">Profiling Kuis Personal</h1>
        <p className="text-text-muted max-w-xl mx-auto">
          Jawab pertanyaan-pertanyaan berikut dengan jujur. AI kami akan menganalisis preferensi risiko dan kondisi finansial Anda untuk menghasilkan rekomendasi yang akurat.
        </p>
      </div>
      <ProfilingWizard />
    </div>
  );
}
