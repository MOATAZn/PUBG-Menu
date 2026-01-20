"use client";
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import Image from "next/image";
import bannerImage from "@/../public/pubg-banner.jpg";

export default function HeroSection() {
  const t = useTranslations("Index");

  // Sequential animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        easing: "easeOut",
      },
    },
  };

  return (
    <section className="relative h-dvh w-full overflow-hidden flex items-center justify-center px-12  ">
      <Image src={bannerImage} alt="PUBG Banner" fill className="absolute inset-0 object-cover -z-10" />
     
      {/* Main Content */}
      <motion.div
        className="relative z-20 text-center px-4 max-w-6xl"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Top Badge - Floating Effect */}
        <motion.div
          variants={itemVariants}
          className="mb-8 mt-16"
        >
          <motion.span
            animate={{
              y: [0, -10, 0],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="inline-block bg-accent-red border-2 border-primary-dark text-text-secondary px-6 py-2 md:text-2xl text-sm font-black uppercase tracking-[0.4em] rounded-lg"
          >
            {t('badge')}
          </motion.span>
        </motion.div>

        {/* Main Brand Title */}
        <motion.h1
          variants={itemVariants}
          className="text-7xl lg:text-[12rem] md:text-[10rem] font-black text-text-secondary mb-20 italic uppercase tracking-tighter leading-[0.85] drop-shadow-2xl"
        >
          {t('title')}
          <span className="text-primary mt-14 block">{t('stitle')}</span>
        </motion.h1>

        {/* Subtext */}
        <motion.p
          variants={itemVariants}
          className="text-md md:text-3xl text-text-secondary mx-auto mb-12 font-medium leading-relaxed  "
        >
          {t('description')}
        </motion.p>

        {/* Button Actions */}
        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row gap-6 justify-center items-center"
        >
          {/* Primary Action: VIEW MENU */}
          <motion.a
            href="#menu"
            whileHover={{ y: -5, boxShadow: "0px 20px 40px rgba(251, 193, 7, 0.4)" }}
            whileTap={{ scale: 0.98 }}
            className="relative group bg-primary text-text-main px-10 py-4 rounded-lg font-black text-xl uppercase italic overflow-hidden transition-all border-2 border-primary-dark"
          >
            <span className="relative z-10">{t('viewMenu')}</span>
          </motion.a>

          <motion.a
            href="#offers"
            whileHover={{ y: -5, boxShadow: "0px 20px 40px rgba(251, 193, 7, 0.4)" }}
            whileTap={{ scale: 0.98 }}
            className="relative group bg-accent-red text-text-secondary px-10 py-4 rounded-lg font-black text-xl uppercase italic overflow-hidden transition-all border-2 border-primary-dark"
          >
            <span className="relative z-10">{t('viewOffers')}</span>
          </motion.a>

          {/* Secondary Action: LOCATION */}
          {/* <motion.a
            href="#location"
            whileHover={{ backgroundColor: "#FFC107", color: "#1A1A1A", borderColor: "#FF9800" }}
            whileTap={{ scale: 0.98 }}
            className="group px-10 py-4 border-2 border-primary text-text-main rounded-lg font-bold text-xl uppercase transition-all flex items-center gap-3 bg-bg-main"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="group-hover:stroke-text-main transition-colors"
            >
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            <span className="text-nowrap">{t('location')}</span>
          </motion.a> */}

        </motion.div>
      </motion.div>
    </section>
  );
} 