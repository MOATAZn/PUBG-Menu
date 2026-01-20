"use client";
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { usePathname } from "next/navigation";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import Image from "next/image";

// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";

export default function TodayOffers() {
    const t = useTranslations("TodayOffers");

    // Get current locale from pathname
    const pathname = usePathname();
    const currentLocale = pathname.split("/")[1] || "en";

    // Sample offers data - replace with your actual data
    const offers = [
        {
            id: 1,
            image: "https://scontent.fcai20-5.fna.fbcdn.net/v/t39.30808-6/568509258_1252023830304996_5860159433245308683_n.jpg?stp=c0.169.1536.1536a_dst-jpg_s206x206_tt6&_nc_cat=106&ccb=1-7&_nc_sid=50ad20&_nc_ohc=zPUJXFa6LdoQ7kNvwEK25yc&_nc_oc=Admeodj9thM5BegjVj2rXb0AQEjGZXemfqOqmp6dx2XUs317kX6jMxAMC7sw81vT2ac&_nc_zt=23&_nc_ht=scontent.fcai20-5.fna&_nc_gid=tUk7nhRAxEcM1JdP-PKR4w&oh=00_AfrRMJG9zYAR4xJQ06EqWoRtnXOqIoEcs82gfzs2-c86Eg&oe=697175D7",
            nameEn: "Crispy Chicken Combo",
            nameAr: "كومبو دجاج مقرمش",
            priceBefore: 50,
            priceAfter: 35,
        },
        {
            id: 2,
            image: "https://scontent.fcai20-5.fna.fbcdn.net/v/t39.30808-6/574948105_1261690609338318_4104869492269892399_n.jpg?stp=c91.0.1258.1258a_dst-jpg_s206x206_tt6&_nc_cat=106&ccb=1-7&_nc_sid=50ad20&_nc_ohc=G0vVe7MuMXAQ7kNvwH7Mxeh&_nc_oc=AdnINwCaj8tyNqwTEy_TIIFxzrsd9bnmjD4rH37LeF6Ot2qC12b0_l6FUEelED3qYGE&_nc_zt=23&_nc_ht=scontent.fcai20-5.fna&_nc_gid=tbTGUz-NdPQuz-acrsI4jw&oh=00_Afr-tNXPTmsA95nacojYG4umqOPXnQxKRtAJBy4RP8c3lg&oe=69717A74",
            nameEn: "Family Mega Meal",
            nameAr: "وجبة عائلية ميجا",
            priceBefore: 80,
            priceAfter: 60,
        },
        {
            id: 3,
            image: "https://scontent.fcai20-1.fna.fbcdn.net/v/t39.30808-6/560440141_1241157481391631_1887436772014316004_n.jpg?stp=c0.119.1080.1080a_dst-jpg_s206x206_tt6&_nc_cat=108&ccb=1-7&_nc_sid=50ad20&_nc_ohc=8enULiPRY14Q7kNvwGyMm9U&_nc_oc=Adl_utqw5GnjXQduOjMkmRghZetA5Vg_sx3Z3i7RnUPYnYPBEnCocYmSwyURkFF2M_o&_nc_zt=23&_nc_ht=scontent.fcai20-1.fna&_nc_gid=tF6bV5ZhJQUZJANObMA3OA&oh=00_AfoiDGj4T0DMBfHMPBPenh85DCSq-zCPzra8VHl4IRVpxg&oe=69716874",
            nameEn: "Spicy Wings Box",
            nameAr: "صندوق أجنحة حارة",
            priceBefore: 45,
            priceAfter: 30,
        },
        {
            id: 4,
            image: "https://scontent.fcai20-4.fna.fbcdn.net/v/t39.30808-6/587204334_1285531040287608_3426308616257067283_n.jpg?stp=c0.169.1536.1536a_dst-jpg_s206x206_tt6&_nc_cat=107&ccb=1-7&_nc_sid=50ad20&_nc_ohc=LwcS0tZ1Xh0Q7kNvwFe4PlO&_nc_oc=Adna8QXRA9mUP4NOMaTKgo5amlapN1maEvcnwYoA3GZLRbGWhbm9vxdZUgmwIAjA0W8&_nc_zt=23&_nc_ht=scontent.fcai20-4.fna&_nc_gid=FPwBC55HhrDwxq7ptVrEfg&oh=00_Afqh9KZ7xgYuvCakK9GKN5LPS2t8BTjm21BfUyPfwxcvUg&oe=69714E76",
            nameEn: "Double Burger Deal",
            nameAr: "وجبة برجر مزدوجة",
            priceBefore: 65,
            priceAfter: 45,
        },
        {
            id: 5,
            image: "https://scontent.fcai20-2.fna.fbcdn.net/v/t39.30808-6/589138719_1284058420434870_6074011652139018651_n.jpg?stp=c0.123.1676.1676a_dst-jpg_s206x206_tt6&_nc_cat=104&ccb=1-7&_nc_sid=50ad20&_nc_ohc=WbDTCxMy_rkQ7kNvwHTe0Yz&_nc_oc=AdkJ617YrOQV4gGR4xUSVw9lAgEElzKZro1lvC0C-FksnO3wF1s9FFddTZsW9-pPzHk&_nc_zt=23&_nc_ht=scontent.fcai20-2.fna&_nc_gid=FPwBC55HhrDwxq7ptVrEfg&oh=00_AfrllcsJ2kKgRA5wFuorUU_4yiwmIMbnzb1CBoki-D4HlA&oe=697179D5",
            nameEn: "Chicken Strips Basket",
            nameAr: "سلة دجاج ستريبس",
            priceBefore: 70,
            priceAfter: 50,
        },
    ];

    return (
        <section id="offers" className="py-20 bg-linear-to-br from-primary to-accent-red" suppressHydrationWarning>
            <div className="container mx-auto px-4 sm:px-6 lg:px-8" suppressHydrationWarning>
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-12"
                >
                    <h2 className="text-4xl md:text-5xl font-black text-text-secondary uppercase mb-4">
                        {t("title")}
                    </h2>
                    <div className="w-24 h-1 bg-primary mx-auto mb-4"></div>
                    <p className="text-text-main font-bold text-lg max-w-2xl mx-auto">
                        {t("subtitle")}
                    </p>
                </motion.div>

                {/* Swiper */}
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                >
                    <Swiper
                        modules={[Pagination, Autoplay]}
                        spaceBetween={30}
                        slidesPerView={1}
                        pagination={{
                            clickable: true,
                            el: '.custom-pagination',
                        }}
                        autoplay={{
                            delay: 3000,
                            disableOnInteraction: false,
                        }}
                        loop={true}
                        breakpoints={{
                            640: {
                                slidesPerView: 2,
                                spaceBetween: 20,
                            },

                            1023: {
                                slidesPerView: 3,
                                spaceBetween: 10,
                            },
                            1400: {
                                slidesPerView: 4,
                                spaceBetween: 30,
                            },
                        }}
                        className="mb-8"
                    >
                        {offers.map((offer, index) => (
                            <SwiperSlide key={offer.id}>
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.5, delay: index * 0.1 }}
                                    whileHover={{ y: -10 }}
                                    className="bg-bg-main rounded-3xl overflow-hidden  transition-all duration-300 border-2 border-gray-100 hover:border-primary h-full flex flex-col"
                                >
                                    {/* Image Container */}
                                    <div className="relative h-56 overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100">
                                        <Image
                                            src={offer.image}
                                            alt={currentLocale === "ar" ? offer.nameAr : offer.nameEn}
                                            fill
                                            className="object-cover transition-transform  hover:scale-110"
                                        />
                                        {/* Discount Badge */}
                                        <div className="absolute top-4 ltr:right-4 rtl:left-4 bg-accent-red text-text-secondary px-5 py-2.5 rounded-full font-black text-xs uppercase shadow-xl animate-pulse">
                                            {Math.round(
                                                ((offer.priceBefore - offer.priceAfter) /
                                                    offer.priceBefore) *
                                                100
                                            )}
                                            % {t("off")}
                                        </div>
                                    </div>

                                    {/* Content */}
                                    <div className="px-6 py-2 flex flex-col grow">
                                        <h3 className="text-lg font-bold text-text-main  py-2 leading-tight ">
                                            {currentLocale === "ar" ? offer.nameAr : offer.nameEn}
                                        </h3>

                                        {/* Pricing */}
                                        <div className="flex items-center justify-between  ">
                                            <div className="flex flex-col">
                                                <span className="text-2xl font-black text-primary leading-none ">
                                                    {offer.priceAfter} <span className="text-base">EGP</span>
                                                </span>
                                                <span className="text-sm text-text-muted line-through font-medium mt-1">
                                                    {offer.priceBefore} EGP
                                                </span>
                                            </div>
                                            <div className="text-right">
                                                <span className=" bg-primary/10 text-primary px-3 py-1 rounded-full text-xs font-bold  ">
                                                    {t("save")}
                                                    <span className="ms-1 mt-3">
                                                        {offer.priceBefore - offer.priceAfter} EGP
                                                    </span>
                                                </span>
                                            </div>
                                        </div>

                                        {/* Order Button */}
                                        {/* <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="w-full bg-gradient-to-r from-primary to-primary-dark hover:from-primary-dark hover:to-primary text-text-main font-black py-3.5 rounded-xl uppercase tracking-wider transition-all duration-300 shadow-lg hover:shadow-xl text-sm"
                    >
                      {t("orderNow")}
                    </motion.button> */}
                                    </div>
                                </motion.div>
                            </SwiperSlide>
                        ))}
                    </Swiper>

                    {/* Custom Pagination Container */}
                    <div className="custom-pagination flex justify-center items-center gap-2 mt-8"></div>
                </motion.div>
            </div>

            {/* Custom Swiper Styles */}
            <style jsx global>{`
        .swiper-pagination-bullet {
          background: #fff;
          width: 12px;
          height: 12px;
          opacity: 0.5;
        }

        .swiper-pagination-bullet-active {
          opacity: 1;
          width: 30px;
          border-radius: 6px;
        }

     
      `}</style>
        </section>
    );
}