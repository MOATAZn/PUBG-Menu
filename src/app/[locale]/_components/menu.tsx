"use client";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { useTranslations } from "next-intl";
import { usePathname } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import {menuData} from "../../_data/menu";

// Animation variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5
    }
  }
};

const tabVariants = {
  inactive: { scale: 1 },
  active: { scale: 1.05 }
};

export default function MenuComponent() {
  const [activeCategory, setActiveCategory] = useState("pizza");
  const t = useTranslations("Menu");
  
  // Get current locale from pathname
  const pathname = usePathname();
  const currentLocale = pathname.split("/")[1] || "en";

  const categories = Object.keys(menuData);

  return (
    <section id="menu" className="py-20 bg-white" suppressHydrationWarning>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8" suppressHydrationWarning>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-black text-text-main uppercase mb-4">
            {t("title")}
          </h2>
          <div className="w-24 h-1 bg-primary mx-auto mb-4"></div>
          <p className="text-text-muted font-medium text-lg max-w-2xl mx-auto">
            {t("subtitle")}
          </p>
          
        </motion.div>

        {/* Category Navigation Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <div className="flex  flex-wrap pb-4 gap-3 scrollbar-hide">
            {categories.map((category) => (
              <motion.button
                key={category}
                variants={tabVariants}
                animate={activeCategory === category ? "active" : "inactive"}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setActiveCategory(category)}
                className={`px-6 py-3 rounded-xl font-bold whitespace-nowrap transition-all duration-300 xs:text-sm lg:text-lg text-[8px] ${
                  activeCategory === category
                    ? "bg-gradient-to-r from-primary to-primary-dark text-text-main shadow-lg"
                    : "bg-gray-100 text-text-muted hover:bg-gray-200"
                }`}
              >
                {t(`categories.${category}`)}
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Menu Items Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
          >
            {menuData[activeCategory as keyof typeof menuData]?.items?.map((item: any) => (
              <motion.div
                key={item.id}
                variants={itemVariants}
                whileHover={{ y: -10 }}
                className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border-2 border-gray-100 hover:border-primary flex flex-col"
              >
                {/* Image */}
                <div className="relative h-48 overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100">
                  <Image
                    src={item.image || "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400"}
                    alt={currentLocale === "ar" ? item.nameAr : item.nameEn}
                    fill
                    className="object-cover transition-transform duration-300 hover:scale-110"
                  />
                </div>

                {/* Content */}
                <div className="p-5 flex flex-col flex-grow">
                  <h3 className="text-xl font-bold text-text-main mb-2 leading-tight">
                    {currentLocale === "ar" ? item.nameAr : item.nameEn}
                  </h3>

                  {item.descriptionEn && (
                    <p className="text-sm text-text-muted mb-3 line-clamp-2">
                      {currentLocale === "ar" ? item.descriptionAr : item.descriptionEn}
                    </p>
                  )}

                  {/* Pricing Section */}
                  {item.sizes && Array.isArray(item.sizes) && item.sizes.length > 0 ? (
                    <div className="mt-auto">
                      <p className="text-xs font-bold text-text-muted uppercase mb-2">
                        {t("sizes")}
                      </p>
                      <div className="space-y-2">
                        {item.sizes.map((size: any, idx: number) => (
                          <div
                            key={idx}
                            className="flex justify-between items-center bg-bg-section px-3 py-2 rounded-lg"
                          >
                            <span className="font-bold text-text-main text-sm">
                              {size.sizeAr
                                ? currentLocale === "ar"
                                  ? size.sizeAr
                                  : size.size
                                : `${size.pieces} pieces`}
                            </span>
                            <span className="font-black text-primary">
                              {size.price} {t("egp")}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ) : item.price ? (
                    <div className="mt-auto">
                      <div className="text-3xl font-black text-primary">
                        {item.price} <span className="text-base">{t("egp")}</span>
                      </div>
                    </div>
                  ) : null}

                  {/* Order Button */}
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full mt-4 bg-gradient-to-r from-primary to-primary-dark hover:from-primary-dark hover:to-primary text-text-main font-black py-3 rounded-xl uppercase tracking-wider transition-all duration-300 shadow-lg hover:shadow-xl text-sm"
                  >
                    {t("orderNow")}
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Custom Scrollbar Styles */}
      <style jsx global>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </section>
  );
}