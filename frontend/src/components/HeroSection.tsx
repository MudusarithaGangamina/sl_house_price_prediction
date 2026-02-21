import { motion } from "framer-motion";
import { TrendingUp, MapPin } from "lucide-react";
import heroBanner from "../assets/hero-banner.jpg";

const HeroSection = () => {
  return (
    <section className="relative w-full h-[420px] md:h-[480px] overflow-hidden rounded-b-3xl">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={heroBanner}
          alt="Sri Lankan hillside property surrounded by tea plantations"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/50 to-background" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-4 max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-2 mb-4"
        >
          <div className="gradient-emerald p-2 rounded-xl">
            <TrendingUp className="w-5 h-5 text-primary-foreground" />
          </div>
          <span className="text-sm font-semibold tracking-wider uppercase text-primary">
            AI-Powered Valuation
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl md:text-6xl font-extrabold leading-tight mb-4"
        >
          Sri Lanka House
          <br />
          <span className="gradient-text">Price Prediction</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-muted-foreground text-lg md:text-xl max-w-2xl mb-6"
        >
          Get instant, ML-powered property valuations with explainable AI
          insights across all major districts.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex items-center gap-2 text-muted-foreground text-sm"
        >
          <MapPin className="w-4 h-4 text-primary" />
          <span>Covering 8 districts &bull; 30+ areas across Sri Lanka</span>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
