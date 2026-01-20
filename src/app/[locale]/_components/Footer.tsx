"use client";
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { Phone, MapPin, Mail, Facebook, Instagram, Twitter } from "lucide-react";

export default function Footer() {
    const t = useTranslations("Footer");
    const pathname = usePathname();
    const currentLocale = pathname.split("/")[1] || "en";

    // Contact information
    const contactInfo = {
        phones: [
            { number: "+20 123 456 7890", label: "phone1" },
            { number: "+20 123 456 7891", label: "phone2" },
        ],
        email: "info@restaurant.com",
    };

    // Locations
    const locations = [
        {
            nameEn: "Downtown Branch",
            nameAr: "فرع وسط البلد",
            addressEn: "123 Main Street, Cairo",
            addressAr: "123 شارع الرئيسي، القاهرة",
            mapLink: "https://maps.google.com",
        },
        {
            nameEn: "Nasr City Branch",
            nameAr: "فرع مدينة نصر",
            addressEn: "456 Nasr City, Cairo",
            addressAr: "456 مدينة نصر، القاهرة",
            mapLink: "https://maps.google.com",
        },
    ];

    // Social media links
    const socialMedia = [
        {
            name: "Facebook",
            icon: Facebook,
            url: "https://facebook.com",
            color: "#1877F2",
        },
        {
            name: "Instagram",
            icon: Instagram,
            url: "https://instagram.com",
            color: "#E4405F",
        },
        {
            name: "Twitter",
            icon: Twitter,
            url: "https://twitter.com",
            color: "#1DA1F2",
        },
    ];

    // Animation variants
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.15,
                delayChildren: 0.3,
            },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.6,
                easing: "easeOut"
            },
        },
    };

    const childItemVariants = {
        hidden: { opacity: 0, x: -20 },
        visible: {
            opacity: 1,
            x: 0,
            transition: {
                duration: 0.4,
                easing: "easeOut"
            },
        },
    };

    const socialItemVariants = {
        hidden: { opacity: 0, scale: 0 },
        visible: {
            opacity: 1,
            scale: 1,
            transition: {
                duration: 0.4,
                easing: "backOut"
            },
        },
    };

    return (
        <footer className="bg-text-main/95 text-text-secondary" id="footer">
            {/* Main Footer Content */}
            <motion.div
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16"
            >
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
                    {/* Brand Section */}
                    <motion.div variants={itemVariants} className="space-y-4">
                        <motion.div
                            variants={childItemVariants}
                            className="flex items-center gap-x-2"
                        >
                            <motion.div
                                whileHover={{ rotate: 360 }}
                                transition={{ duration: 0.6 }}
                                className="w-12 h-12 bg-primary rounded-full flex items-center justify-center"
                            >
                                <span className="text-2xl m-2">🍗</span>
                            </motion.div>
                            <h3 className="text-2xl font-black text-primary uppercase italic">
                                {t("brandName")}
                            </h3>
                        </motion.div>
                        <motion.p
                            variants={childItemVariants}
                            className="text-text-secondary/80 text-sm leading-relaxed"
                        >
                            {t("brandDescription")}
                        </motion.p>
                    </motion.div>

                    {/* Contact Information */}
                    <motion.div variants={itemVariants} className="space-y-4">
                        <motion.h4
                            variants={childItemVariants}
                            className="text-xl font-bold text-primary uppercase border-b-2 border-primary/30 pb-2 inline-block"
                        >
                            {t("contactTitle")}
                        </motion.h4>
                        <motion.div
                            variants={containerVariants}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                            className="space-y-3"
                        >
                            {contactInfo.phones.map((phone, index) => (
                                <motion.a
                                    key={index}
                                    variants={childItemVariants}
                                    href={`tel:${phone.number}`}
                                    whileHover={{ x: 5 }}
                                    className="flex items-center space-x-3 rtl:space-x-reverse hover:text-primary transition-colors group"
                                >
                                    <motion.div
                                        whileHover={{ rotate: 15 }}
                                        className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors"
                                    >
                                        <Phone className="w-5 h-5 text-primary" />
                                    </motion.div>
                                    <span className="text-sm font-medium">{phone.number}</span>
                                </motion.a>
                            ))}
                            <motion.a
                                variants={childItemVariants}
                                href={`mailto:${contactInfo.email}`}
                                whileHover={{ x: 5 }}
                                className="flex items-center space-x-3 rtl:space-x-reverse hover:text-primary transition-colors group"
                            >
                                <motion.div
                                    whileHover={{ rotate: 15 }}
                                    className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors"
                                >
                                    <Mail className="w-5 h-5 text-primary" />
                                </motion.div>
                                <span className="text-sm font-medium">{contactInfo.email}</span>
                            </motion.a>
                        </motion.div>
                    </motion.div>

                    {/* Locations */}
                    <motion.div variants={itemVariants} className="space-y-4">
                        <motion.h4
                            variants={childItemVariants}
                            className="text-xl font-bold text-primary uppercase border-b-2 border-primary/30 pb-2 inline-block"
                        >
                            {t("locationsTitle")}
                        </motion.h4>
                        <motion.div
                            variants={containerVariants}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                            className="space-y-4"
                        >
                            {locations.map((location, index) => (
                                <motion.a
                                    key={index}
                                    variants={childItemVariants}
                                    href={location.mapLink}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    whileHover={{ x: 5 }}
                                    className="block group"
                                >
                                    <div className="flex items-start space-x-3 rtl:space-x-reverse hover:text-primary transition-colors">
                                        <motion.div
                                            whileHover={{ scale: 1.1 }}
                                            className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors flex-shrink-0"
                                        >
                                            <MapPin className="w-5 h-5 text-primary" />
                                        </motion.div>
                                        <div>
                                            <h5 className="font-bold text-sm mb-1">
                                                {currentLocale === "ar"
                                                    ? location.nameAr
                                                    : location.nameEn}
                                            </h5>
                                            <p className="text-xs text-text-secondary/70">
                                                {currentLocale === "ar"
                                                    ? location.addressAr
                                                    : location.addressEn}
                                            </p>
                                        </div>
                                    </div>
                                </motion.a>
                            ))}
                        </motion.div>
                    </motion.div>

                    {/* Social Media */}
                    <motion.div variants={itemVariants} className="space-y-4">
                        <motion.h4
                            variants={childItemVariants}
                            className="text-xl font-bold text-primary uppercase border-b-2 border-primary/30 pb-2 inline-block"
                        >
                            {t("followUs")}
                        </motion.h4>
                        <motion.div
                            variants={containerVariants}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                            className="flex flex-wrap gap-3"
                        >
                            {socialMedia.map((social, index) => {
                                const Icon = social.icon;
                                return (
                                    <motion.a
                                        key={index}
                                        variants={socialItemVariants}
                                        href={social.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        whileHover={{ scale: 1.15, y: -5, rotate: 5 }}
                                        whileTap={{ scale: 0.9 }}
                                        className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center hover:bg-primary transition-all duration-300 group"
                                        aria-label={social.name}
                                    >
                                        <Icon className="w-6 h-6 text-primary group-hover:text-text-main transition-colors" />
                                    </motion.a>
                                );
                            })}
                        </motion.div>
                        <motion.div variants={childItemVariants} className="pt-4">
                            <p className="text-xs text-text-secondary/70 mb-2">
                                {t("openingHours")}
                            </p>
                            <p className="text-sm font-medium">{t("hours")}</p>
                        </motion.div>
                    </motion.div>
                </div>
            </motion.div>

            {/* Bottom Bar */}
            <div className="border-t border-text-secondary/10">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6">
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        variants={{
                            hidden: { opacity: 0 },
                            visible: {
                                opacity: 1,
                                transition: {
                                    staggerChildren: 0.2,
                                    delayChildren: 0.3,
                                },
                            },
                        }}
                        className="flex flex-col md:flex-row justify-between items-center gap-4"
                    >
                        <motion.p
                            variants={{
                                hidden: { opacity: 0, x: -30 },
                                visible: { opacity: 1, x: 0, transition: { duration: 0.6 } },
                            }}
                            className="text-sm text-text-secondary/70 text-center md:text-left"
                        >
                            © {new Date().getFullYear()} {t("brandName")}. {t("allRightsReserved")}
                        </motion.p>
                        <motion.div
                            variants={{
                                hidden: { opacity: 0, x: 30 },
                                visible: { opacity: 1, x: 0, transition: { duration: 0.6 } },
                            }}
                            className="flex items-center gap-2 text-sm text-text-secondary/70"
                        >
                            <span>{t("poweredBy")}</span>
                            <motion.a
                                href="https://yourcompany.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                whileHover={{ scale: 1.05 }}
                                className="text-primary font-bold hover:text-primary-dark transition-colors"
                            >
                                Eng. Moataz Ibrahim
                                              </motion.a>
                        </motion.div>
                    </motion.div>
                </div>
            </div>
        </footer>
    );
}