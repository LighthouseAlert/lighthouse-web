import { motion } from "framer-motion"
import { CheckCircle2, Clock } from "lucide-react"

export function RoadmapSection() {
    const phases = [
        {
            phase: "Phase 1",
            title: "Real-time Alerts",
            status: "active",
            description: "Instant notifications for suspicious transactions, anomalies, and early risk signals.",
            features: [
                "Transaction anomaly detection",
                "Real-time alert system",
                "API integrations",
                "KPI dashboard",
            ],
            color: "amber",
            icon: CheckCircle2,
        },
        {
            phase: "Phase 2",
            title: "Chargeback Management",
            status: "coming",
            description: "End-to-end chargeback prevention, dispute management, and automated remediation workflows.",
            features: [
                "Chargeback prevention tools",
                "Automated dispute workflows",
                "Evidence management",
                "Win rate optimization",
            ],
            color: "teal",
            icon: Clock,
        },
    ]

    return (
        <section className="py-24 bg-gradient-to-b from-white to-gray-50">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6 }}
                    className="max-w-3xl mx-auto text-center mb-16"
                >
                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-charcoal mb-6">
                        Your path to complete
                        <br />
                        <span className="text-cobalt-600">revenue protection</span>
                    </h2>
                    <p className="text-lg text-gray-600 leading-relaxed">
                        Lighthouse starts with proactive alerts. Soon, we'll expand to comprehensive chargeback
                        management—giving you full control from detection to resolution.
                    </p>
                </motion.div>

                <div className="max-w-5xl mx-auto relative">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        {phases.map((phase, index) => {
                            const Icon = phase.icon
                            const isActive = phase.status === "active"
                            const bgColor = phase.color === "amber" ? "bg-amber-50 border-amber-200" : "bg-teal-50 border-teal-200"
                            const textColor = phase.color === "amber" ? "text-amber-700" : "text-teal-700"
                            const badgeColor = phase.color === "amber" ? "bg-amber-100 text-amber-800" : "bg-teal-100 text-teal-800"

                            return (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true, margin: "-50px" }}
                                    transition={{ duration: 0.6, delay: index * 0.2 }}
                                    className={`relative rounded-xl border-2 ${bgColor} p-8 shadow-sm`}
                                >
                                    <div className="flex items-start justify-between mb-6">
                                        <div>
                                            <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold mb-3 ${badgeColor}`}>
                                                {phase.phase}
                                            </span>
                                            <h3 className="text-2xl font-bold text-charcoal mb-2">{phase.title}</h3>
                                            <p className="text-gray-600 leading-relaxed">{phase.description}</p>
                                        </div>
                                        <div className={`flex-shrink-0 ${textColor}`}>
                                            <Icon className="w-8 h-8" strokeWidth={1.5} />
                                        </div>
                                    </div>

                                    <div className="space-y-3">
                                        {phase.features.map((feature, featIndex) => (
                                            <div key={featIndex} className="flex items-start gap-3">
                                                <div className={`flex-shrink-0 mt-1 ${textColor}`}>
                                                    <CheckCircle2 className="w-5 h-5" strokeWidth={1.5} />
                                                </div>
                                                <span className="text-gray-700">{feature}</span>
                                            </div>
                                        ))}
                                    </div>

                                    {isActive && (
                                        <div className="mt-6 pt-6 border-t border-amber-300">
                                            <span className="text-sm font-semibold text-amber-800">✓ Available Now</span>
                                        </div>
                                    )}

                                    {!isActive && (
                                        <div className="mt-6 pt-6 border-t border-teal-300">
                                            <span className="text-sm font-semibold text-teal-800">Coming Soon</span>
                                        </div>
                                    )}
                                </motion.div>
                            )
                        })}
                    </div>
                </div>
            </div>
        </section>
    )
}

