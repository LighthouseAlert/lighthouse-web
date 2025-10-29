import { motion } from "framer-motion"
import { Bell, Activity, Zap, BarChart3 } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export function SolutionSection() {
    const features = [
        {
            icon: Bell,
            title: "Real-time Alerts",
            description: "Instant notifications when suspicious patterns or anomalies are detected, giving you time to act before disputes escalate.",
            color: "text-amber-600",
            bgColor: "bg-amber-50",
        },
        {
            icon: Activity,
            title: "Anomaly Detection",
            description: "Advanced machine learning identifies unusual transaction behavior, velocity patterns, and risk signals across your payment flow.",
            color: "text-teal-600",
            bgColor: "bg-teal-50",
        },
        {
            icon: Zap,
            title: "API & System Integrations",
            description: "Seamless connections with major payment processors, e-commerce platforms, and fraud prevention tools. Deploy in minutes, not months.",
            color: "text-cobalt-600",
            bgColor: "bg-cobalt-50",
        },
        {
            icon: BarChart3,
            title: "KPI Tracking Dashboard",
            description: "Centralized visibility into transaction health, alert volumes, risk trends, and revenue protection metrics—all in one place.",
            color: "text-cobalt-600",
            bgColor: "bg-cobalt-50",
        },
    ]

    return (
        <section className="py-24 bg-white">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6 }}
                    className="max-w-3xl mx-auto text-center mb-16"
                >
                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-charcoal mb-6">
                        Stay ahead of risk with
                        <br />
                        <span className="text-cobalt-600">Lighthouse alerts</span>
                    </h2>
                    <p className="text-lg text-gray-600 leading-relaxed">
                        Your first line of defense against revenue loss. Proactive monitoring, intelligent detection,
                        and actionable insights—all working together to protect your business.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
                    {features.map((feature, index) => {
                        const Icon = feature.icon
                        return (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-50px" }}
                                transition={{ duration: 0.6, delay: index * 0.1 }}
                            >
                                <Card className="h-full border-gray-100 hover:border-cobalt-200 transition-colors">
                                    <CardHeader>
                                        <div className={`inline-flex items-center justify-center w-12 h-12 rounded-lg ${feature.bgColor} mb-4`}>
                                            <Icon className={`w-6 h-6 ${feature.color}`} strokeWidth={1.5} />
                                        </div>
                                        <CardTitle className="text-xl">{feature.title}</CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        <CardDescription className="text-base leading-relaxed">
                                            {feature.description}
                                        </CardDescription>
                                    </CardContent>
                                </Card>
                            </motion.div>
                        )
                    })}
                </div>
            </div>
        </section>
    )
}

