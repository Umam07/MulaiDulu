"use client";

import Link from "next/link";
import { 
  TrendingUp, 
  ShieldCheck, 
  PieChart, 
  ArrowRight, 
  BrainCircuit, 
  BarChart3, 
  Globe, 
  Shield, 
  Zap, 
  ChevronRight,
  Star,
  Users,
  Award,
  CheckCircle2
} from "lucide-react";
import { motion } from "framer-motion";
import { HeaderThemeToggle } from "@/components/modules/layout/HeaderThemeToggle";
import { HeaderLangToggle } from "@/components/modules/layout/HeaderLangToggle";
import { useI18n } from "@/components/providers/I18nProvider";

export default function LandingPage() {
  const { t } = useI18n();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground overflow-x-hidden">
      {/* Decorative Background Elements */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/10 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-500/10 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: "2s" }} />
        <div className="absolute top-[20%] right-[10%] w-[30%] h-[30%] bg-purple-500/5 rounded-full blur-[100px]" />
      </div>

      {/* Navbar */}
      <header className="fixed top-0 w-full z-50 border-b border-border-subtle bg-background/60 backdrop-blur-xl">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-2"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-blue-600 flex items-center justify-center shadow-lg shadow-primary/20">
              <BarChart3 className="w-6 h-6 text-white" />
            </div>
            <span className="font-bold text-2xl tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-foreground to-foreground/70">MulaiDulu</span>
          </motion.div>
          
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-text-muted">
            {["nav.features", "nav.howitworks", "nav.encyclopedia"].map((key) => (
              <Link key={key} href={`#${key.split(".")[1]}`} className="hover:text-primary transition-colors relative group">
                {t(key)}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all group-hover:w-full" />
              </Link>
            ))}
          </nav>
          
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-3"
          >
            <div className="flex items-center gap-1 bg-surface/50 p-1 rounded-full border border-border-subtle backdrop-blur-md">
              <HeaderLangToggle />
              <HeaderThemeToggle />
            </div>
            <Link href="/login" className="hidden sm:block text-sm font-bold hover:text-primary transition-colors px-2">
              {t("nav.login")}
            </Link>
            <Link href="/register" className="hidden sm:flex items-center gap-2 bg-primary hover:bg-primary/90 text-white px-5 py-2.5 rounded-full font-medium transition-all hover:shadow-lg hover:shadow-primary/30 active:scale-95 text-sm">
              {t("nav.register")}
            </Link>
          </motion.div>
        </div>
      </header>

      <main className="relative z-10">
        {/* Hero Section */}
        <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
          <div className="absolute inset-0 grid-pattern opacity-30 [mask-image:radial-gradient(ellipse_at_center,black,transparent_80%)]" />
          
          <div className="container mx-auto px-4 flex flex-col items-center text-center relative z-10">
            {/* Removed: hero.badge */}

            
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="text-5xl md:text-8xl font-black tracking-tight mb-8 max-w-5xl leading-[1.1]"
            >
              {t("hero.title1")} <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 via-primary to-purple-500 bg-300% animate-gradient">
                {t("hero.title2")}
              </span>
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="text-lg md:text-2xl text-text-muted max-w-3xl mb-12 leading-relaxed font-medium"
            >
              {t("hero.desc")}
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="flex flex-col sm:flex-row items-center gap-6"
            >
              <Link href="/dashboard" className="w-full sm:w-auto group relative inline-flex items-center justify-center gap-3 bg-foreground text-background px-10 py-5 rounded-2xl font-bold transition-all hover:scale-105 active:scale-95 shadow-2xl overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                {t("hero.cta.primary")}
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link href="#howitworks" className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-surface/40 hover:bg-surface/60 text-foreground border border-border-subtle px-10 py-5 rounded-2xl font-bold transition-all backdrop-blur-md">
                {t("hero.cta.secondary")}
              </Link>
            </motion.div>

            {/* Removed: Stats Bar */}

          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="py-24 relative overflow-hidden">
          <div className="container mx-auto px-4">
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={containerVariants}
              className="text-center max-w-3xl mx-auto mb-20"
            >
              <motion.h2 variants={itemVariants} className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">{t("features.title")}</motion.h2>
              <motion.p variants={itemVariants} className="text-xl text-text-muted leading-relaxed font-medium">{t("features.desc")}</motion.p>
            </motion.div>
            
            <div className="grid md:grid-cols-3 gap-8">
              <FeatureCard 
                index={0}
                icon={<Globe className="w-8 h-8 text-blue-500" />}
                title={t("features.radar.title")}
                description={t("features.radar.desc")}
                gradient="from-blue-500/20 to-cyan-500/20"
              />
              <FeatureCard 
                index={1}
                icon={<Shield className="w-8 h-8 text-emerald-500" />}
                title={t("features.profile.title")}
                description={t("features.profile.desc")}
                gradient="from-emerald-500/20 to-teal-500/20"
              />
              <FeatureCard 
                index={2}
                icon={<Zap className="w-8 h-8 text-amber-500" />}
                title={t("features.simulator.title")}
                description={t("features.simulator.desc")}
                gradient="from-amber-500/20 to-orange-500/20"
              />
            </div>
          </div>
        </section>

        {/* How it Works Section */}
        <section id="howitworks" className="py-24 bg-surface/30 backdrop-blur-sm border-y border-border-subtle">
          <div className="container mx-auto px-4">
            <div className="text-center mb-20">
              <h2 className="text-4xl font-bold mb-4">{t("how.title")}</h2>
            </div>
            
            <div className="grid md:grid-cols-3 gap-12 relative">
              {/* Connector line for desktop */}
              <div className="hidden md:block absolute top-24 left-[15%] right-[15%] h-0.5 bg-gradient-to-r from-primary/10 via-primary/30 to-primary/10" />
              
              <StepItem 
                number="01"
                title={t("how.step1.title")}
                description={t("how.step1.desc")}
              />
              <StepItem 
                number="02"
                title={t("how.step2.title")}
                description={t("how.step2.desc")}
              />
              <StepItem 
                number="03"
                title={t("how.step3.title")}
                description={t("how.step3.desc")}
              />
            </div>
          </div>
        </section>

        {/* Removed: Testimonials Section */}


        {/* CTA Section */}
        <section className="py-24 container mx-auto px-4">
          <div className="relative rounded-[3rem] overflow-hidden bg-foreground text-background p-12 md:p-24 text-center">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/40 to-purple-600/40 opacity-50" />
            <div className="relative z-10">
              <h2 className="text-4xl md:text-6xl font-black mb-8 leading-tight">
                Siap Amankan Masa Depan <br className="hidden md:block" /> Keuangan Anda?
              </h2>
              <p className="text-xl text-background/80 mb-12 max-w-2xl mx-auto">
                Pelajari bagaimana AI dapat membantu Anda menavigasi kompleksitas ekonomi dengan lebih percaya diri.
              </p>
              <Link href="/dashboard" className="inline-flex items-center gap-3 bg-background text-foreground px-12 py-6 rounded-2xl font-black text-xl transition-all hover:scale-105 active:scale-95 shadow-2xl">
                {t("nav.start")}
                <ChevronRight className="w-6 h-6" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="py-16 border-t border-border-subtle bg-surface/50 backdrop-blur-md">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-2">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                  <BarChart3 className="w-5 h-5 text-white" />
                </div>
                <span className="font-bold text-xl tracking-tight">MulaiDulu</span>
              </div>
              <p className="text-text-muted max-w-xs leading-relaxed">
                Platform Intelligence Keuangan terpercaya untuk generasi baru investor Indonesia.
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-6 uppercase text-xs tracking-widest text-primary">Navigasi</h4>
              <ul className="space-y-4 text-sm font-medium">
                <li><Link href="#features" className="text-text-muted hover:text-foreground transition-colors">{t("nav.features")}</Link></li>
                <li><Link href="#howitworks" className="text-text-muted hover:text-foreground transition-colors">{t("nav.howitworks")}</Link></li>
                <li><Link href="#encyclopedia" className="text-text-muted hover:text-foreground transition-colors">{t("nav.encyclopedia")}</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-6 uppercase text-xs tracking-widest text-primary">Hukum</h4>
              <ul className="space-y-4 text-sm font-medium">
                <li><Link href="#" className="text-text-muted hover:text-foreground transition-colors">Privacy Policy</Link></li>
                <li><Link href="#" className="text-text-muted hover:text-foreground transition-colors">Terms of Service</Link></li>
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-border-subtle text-center text-sm text-text-muted">
            <p>{t("footer.disclaimer")}</p>
            <p className="mt-4 font-semibold text-foreground/50">{t("footer.copyright")}</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({ index, icon, title, description, gradient }: { index: number, icon: React.ReactNode, title: string, description: string, gradient: string }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      whileHover={{ y: -10 }}
      className="relative p-8 rounded-[2.5rem] bg-surface border border-border-subtle hover:border-primary/30 transition-all group overflow-hidden"
    >
      <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${gradient} blur-[40px] -mr-16 -mt-16 transition-all group-hover:scale-150 opacity-50`} />
      
      <div className="relative z-10">
        <div className="w-16 h-16 rounded-2xl bg-surface border border-border-subtle flex items-center justify-center mb-8 shadow-sm group-hover:shadow-xl group-hover:shadow-primary/5 group-hover:scale-110 transition-all duration-500">
          {icon}
        </div>
        <h3 className="text-2xl font-bold mb-4 tracking-tight">{title}</h3>
        <p className="text-text-muted leading-relaxed font-medium">{description}</p>
      </div>
    </motion.div>
  );
}

function StepItem({ number, title, description }: { number: string, title: string, description: string }) {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      className="relative flex flex-col items-center text-center group"
    >
      <div className="w-20 h-20 rounded-full bg-background border-4 border-primary/20 flex items-center justify-center mb-8 relative z-10 group-hover:border-primary transition-colors duration-500">
        <span className="text-2xl font-black text-primary">{number}</span>
      </div>
      <h3 className="text-2xl font-bold mb-4">{title}</h3>
      <p className="text-text-muted leading-relaxed font-medium max-w-[250px]">{description}</p>
    </motion.div>
  );
}
