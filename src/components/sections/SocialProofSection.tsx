import { motion } from "framer-motion"
import { Quote } from "lucide-react"

export function SocialProofSection() {
    const testimonials = [
        {
            quote: "We reduced fraud-related losses by 35% within the first month. Lighthouse's real-time alerts let us act before disputes became chargebacks.",
            author: "Sarah Chen",
            role: "VP of Risk Management",
            company: "TechCommerce Inc.",
        },
        {
            quote: "The visibility into transaction anomalies is game-changing. We can now identify risky patterns we never saw before.",
            author: "Michael Rodriguez",
            role: "Head of Payments",
            company: "Global Retail Solutions",
        },
        {
            quote: "Lighthouse's integration was seamless. We had alerts flowing within hours, not weeks.",
            author: "Jennifer Park",
            role: "Director of Fintech Operations",
            company: "PayFlow Systems",
        },
    ]

    const stats = [
        { value: "35%", label: "Average reduction in fraud losses" },
        { value: "< 24hrs", label: "Typical integration time" },
        { value: "10,000+", label: "Transactions monitored daily" },
        { value: "98%", label: "Customer satisfaction rate" },
    ]

    return (
        <section className="py-24 bg-white">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                {/* Stats Grid */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6 }}
                    className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-20 max-w-5xl mx-auto"
                >
                    {stats.map((stat, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{ duration: 0.4, delay: index * 0.1 }}
                            className="text-center"
                        >
                            <div className="text-3xl md:text-4xl font-bold text-cobalt-600 mb-2">{stat.value}</div>
                            <div className="text-sm text-gray-600">{stat.label}</div>
                        </motion.div>
                    ))}
                </motion.div>

                {/* Testimonials */}
                <div className="max-w-5xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.6 }}
                        className="text-center mb-12"
                    >
                        <h2 className="text-3xl sm:text-4xl font-bold text-charcoal mb-4">
                            Trusted by forward-thinking
                            <br />
                            <span className="text-cobalt-600">fintech leaders</span>
                        </h2>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {testimonials.map((testimonial, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-50px" }}
                                transition={{ duration: 0.6, delay: index * 0.1 }}
                                className="bg-gray-50 rounded-xl p-6 border border-gray-100"
                            >
                                <Quote className="w-8 h-8 text-cobalt-600 mb-4" strokeWidth={1.5} />
                                <p className="text-gray-700 leading-relaxed mb-6 italic">
                                    "{testimonial.quote}"
                                </p>
                                <div className="border-t border-gray-200 pt-4">
                                    <div className="font-semibold text-charcoal">{testimonial.author}</div>
                                    <div className="text-sm text-gray-600">{testimonial.role}</div>
                                    <div className="text-sm font-medium text-cobalt-600 mt-1">{testimonial.company}</div>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    {/* Trust Logos */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.6, delay: 0.4 }}
                        className="mt-20"
                    >
                        <p className="text-sm text-gray-500 mb-8 text-center font-medium uppercase tracking-wider">
                            Integrates with leading platforms
                        </p>
                        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8 items-center justify-items-center">
                            {/* Payment Processors */}
                            <motion.div
                                initial={{ opacity: 0, y: 10 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.4, delay: 0.5 }}
                                className="flex items-center justify-center h-12 grayscale hover:grayscale-0 transition-all duration-300"
                            >
                                <img
                                    src="https://logos-world.net/wp-content/uploads/2020/11/Stripe-Logo.png"
                                    alt="Stripe payment processor logo"
                                    className="h-8 w-auto object-contain opacity-70 hover:opacity-100 transition-opacity"
                                    onError={(e) => {
                                        e.currentTarget.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='30'%3E%3Ctext x='50%' y='50%' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='12' fill='%23666'%3EStripe%3C/text%3E%3C/svg%3E"
                                    }}
                                />
                            </motion.div>
                            <motion.div
                                initial={{ opacity: 0, y: 10 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.4, delay: 0.55 }}
                                className="flex items-center justify-center h-12 grayscale hover:grayscale-0 transition-all duration-300"
                            >
                                <img
                                    src="https://logos-world.net/wp-content/uploads/2020/11/PayPal-Logo.png"
                                    alt="PayPal payment processor logo"
                                    className="h-8 w-auto object-contain opacity-70 hover:opacity-100 transition-opacity"
                                    onError={(e) => {
                                        e.currentTarget.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='30'%3E%3Ctext x='50%' y='50%' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='12' fill='%23666'%3EPayPal%3C/text%3E%3C/svg%3E"
                                    }}
                                />
                            </motion.div>
                            <motion.div
                                initial={{ opacity: 0, y: 10 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.4, delay: 0.6 }}
                                className="flex items-center justify-center h-12 grayscale hover:grayscale-0 transition-all duration-300"
                            >
                                <img
                                    src="https://logos-world.net/wp-content/uploads/2020/10/Square-Logo.png"
                                    alt="Square payment processor logo"
                                    className="h-8 w-auto object-contain opacity-70 hover:opacity-100 transition-opacity"
                                    onError={(e) => {
                                        e.currentTarget.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='30'%3E%3Ctext x='50%' y='50%' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='12' fill='%23666'%3ESquare%3C/text%3E%3C/svg%3E"
                                    }}
                                />
                            </motion.div>
                            <motion.div
                                initial={{ opacity: 0, y: 10 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.4, delay: 0.65 }}
                                className="flex items-center justify-center h-12 grayscale hover:grayscale-0 transition-all duration-300"
                            >
                                <img
                                    src="https://logos-world.net/wp-content/uploads/2020/09/Adyen-Logo.png"
                                    alt="Adyen payment processor logo"
                                    className="h-8 w-auto object-contain opacity-70 hover:opacity-100 transition-opacity"
                                    onError={(e) => {
                                        e.currentTarget.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='30'%3E%3Ctext x='50%' y='50%' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='12' fill='%23666'%3EAdyen%3C/text%3E%3C/svg%3E"
                                    }}
                                />
                            </motion.div>

                            {/* E-commerce Platforms */}
                            <motion.div
                                initial={{ opacity: 0, y: 10 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.4, delay: 0.7 }}
                                className="flex items-center justify-center h-12 grayscale hover:grayscale-0 transition-all duration-300"
                            >
                                <img
                                    src="https://logos-world.net/wp-content/uploads/2020/10/Shopify-Logo.png"
                                    alt="Shopify e-commerce platform logo"
                                    className="h-8 w-auto object-contain opacity-70 hover:opacity-100 transition-opacity"
                                    onError={(e) => {
                                        e.currentTarget.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='30'%3E%3Ctext x='50%' y='50%' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='12' fill='%23666'%3EShopify%3C/text%3E%3C/svg%3E"
                                    }}
                                />
                            </motion.div>
                            <motion.div
                                initial={{ opacity: 0, y: 10 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.4, delay: 0.75 }}
                                className="flex items-center justify-center h-12 grayscale hover:grayscale-0 transition-all duration-300"
                            >
                                <img
                                    src="https://logos-world.net/wp-content/uploads/2020/09/WooCommerce-Logo.png"
                                    alt="WooCommerce e-commerce platform logo"
                                    className="h-8 w-auto object-contain opacity-70 hover:opacity-100 transition-opacity"
                                    onError={(e) => {
                                        e.currentTarget.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='30'%3E%3Ctext x='50%' y='50%' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='12' fill='%23666'%3EWooCommerce%3C/text%3E%3C/svg%3E"
                                    }}
                                />
                            </motion.div>
                        </div>
                        <p className="text-xs text-gray-400 mt-6 text-center">
                            Replace logo URLs with your own assets in production
                        </p>
                    </motion.div>
                </div>
            </div>
        </section>
    )
}

