import { motion, useScroll, useTransform } from "framer-motion"
import { Link } from "react-router-dom"
import { ArrowRight, AlertCircle as LighthouseIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useRef } from "react"

export function HeroSection() {
    const containerRef = useRef<HTMLElement>(null)

    // Optimized parallax scroll effect
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end start"]
    })

    // Smooth parallax with reduced movement for better performance
    const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"])
    const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0.8])

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.12,
                delayChildren: 0.15
            }
        }
    }

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                type: "tween",
                duration: 0.6,
                ease: [0.22, 1, 0.36, 1]
            }
        }
    }

    return (
        <section ref={containerRef} className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16 md:pt-20">
            {/* Full-size Background Image with optimized parallax */}
            <motion.div
                style={{
                    y,
                    backgroundImage: "url('https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=1920&h=1080&fit=crop&q=80')",
                }}
                className="absolute top-16 md:top-20 left-0 right-0 bottom-0 bg-cover bg-center bg-no-repeat will-change-transform"
            >
                {/* Simplified gradient overlay - single div for better performance */}
                <div className="absolute inset-0 bg-gradient-to-b from-cobalt-900/85 via-cobalt-900/75 to-cobalt-900/85" />
                <div className="absolute inset-0 bg-black/30" />

                {/* Simplified static gradient orbs - using CSS instead of JS */}
                <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-amber-500/10 rounded-full blur-2xl opacity-50" />
                <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-teal-500/10 rounded-full blur-2xl opacity-50" />
            </motion.div>

            {/* Content with stagger animation and fade on scroll */}
            <motion.div
                style={{ opacity }}
                className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10"
            >
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                    className="max-w-4xl mx-auto text-center"
                >
                    {/* Badge with optimized glassmorphism */}
                    <motion.div
                        variants={itemVariants}
                        className="inline-flex items-center gap-2 mb-8 px-5 py-2.5 bg-white/10 backdrop-blur-md border border-white/20 rounded-full text-amber-100 text-sm font-semibold shadow-lg"
                    >
                        <LighthouseIcon className="w-4 h-4" />
                        Proactive Risk Management Platform
                    </motion.div>

                    {/* Hero heading with static gradient text - optimized */}
                    <motion.h1
                        variants={itemVariants}
                        className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold mb-6 leading-tight tracking-tight"
                    >
                        <span className="block text-white drop-shadow-2xl">
                            See threats before they
                        </span>
                        <span className="block bg-gradient-to-r from-amber-400 via-amber-300 to-teal-400 bg-clip-text text-transparent mt-2">
                            become chargebacks
                        </span>
                    </motion.h1>

                    <motion.p
                        variants={itemVariants}
                        className="text-lg sm:text-xl text-gray-100 mb-12 max-w-2xl mx-auto leading-relaxed drop-shadow-lg font-light"
                    >
                        Real-time alerts and proactive visibility to protect your revenue.
                        <br className="hidden sm:block" />
                        <span className="text-white font-medium"> Act before disputes become losses</span>—with Lighthouse guiding your way.
                    </motion.p>

                    <motion.div
                        variants={itemVariants}
                        className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16"
                    >
                        <Link to="/request-demo">
                            <Button
                                size="lg"
                                className="group w-full sm:w-auto bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white border-0 shadow-xl shadow-amber-500/30 hover:shadow-amber-500/40 transition-all duration-200 hover:scale-105"
                            >
                                Request a Demo
                                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform duration-200" />
                            </Button>
                        </Link>
                        <Button
                            variant="outline"
                            size="lg"
                            className="w-full sm:w-auto border-2 border-white/30 backdrop-blur-sm bg-white/10 text-white hover:bg-white/20 hover:border-white transition-all duration-200 shadow-lg hover:scale-105"
                        >
                            See Lighthouse in Action
                        </Button>
                    </motion.div>

                    {/* Modern Stats Grid */}
                    <motion.div
                        variants={containerVariants}
                        className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-4xl mx-auto"
                    >
                        {[
                            { title: "Real-time", desc: "Instant alerts the moment risk is detected" },
                            { title: "Proactive", desc: "Act before chargebacks hit your bottom line" },
                            { title: "Integrated", desc: "Seamless API connections with your systems" }
                        ].map((stat) => (
                            <motion.div
                                key={stat.title}
                                variants={itemVariants}
                                className="group relative p-6 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:bg-white/10 hover:border-white/20 hover:scale-105 hover:-translate-y-1 transition-all duration-200 will-change-transform"
                            >
                                <div className="relative">
                                    <div className="text-3xl font-bold bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent mb-2">
                                        {stat.title}
                                    </div>
                                    <div className="text-sm text-gray-300">{stat.desc}</div>
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>
                </motion.div>
            </motion.div>
        </section>
    )
}

