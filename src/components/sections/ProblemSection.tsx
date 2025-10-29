import { motion } from "framer-motion"
import { TrendingDown, AlertTriangle, DollarSign } from "lucide-react"

export function ProblemSection() {
    const problems = [
        {
            icon: TrendingDown,
            stat: "$112B+",
            description: "Lost annually to fraud and chargebacks",
            color: "text-red-600",
        },
        {
            icon: AlertTriangle,
            stat: "90%",
            description: "Of merchants lack real-time visibility into transaction risk",
            color: "text-amber-600",
        },
        {
            icon: DollarSign,
            stat: "3-5x",
            description: "The true cost of a chargeback (including fees, time, and lost inventory)",
            color: "text-red-600",
        },
    ]

    return (
        <section className="py-24 bg-gray-50">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6 }}
                    className="max-w-3xl mx-auto text-center mb-16"
                >
                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-charcoal mb-6">
                        The hidden cost of
                        <br />
                        <span className="text-cobalt-600">invisible risk</span>
                    </h2>
                    <p className="text-lg text-gray-600 leading-relaxed">
                        Merchants, payment processors, and fintechs lose billions each year to fraud,
                        disputes, and chargebacks. The real problem? You only see the damage after it's too late.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                    {problems.map((problem, index) => {
                        const Icon = problem.icon
                        return (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-50px" }}
                                transition={{ duration: 0.6, delay: index * 0.1 }}
                                className="bg-white rounded-xl p-8 shadow-sm border border-gray-100 text-center"
                            >
                                <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full bg-gray-50 mb-6 ${problem.color}`}>
                                    <Icon className="w-8 h-8" strokeWidth={1.5} />
                                </div>
                                <div className={`text-4xl font-bold mb-3 ${problem.color}`}>
                                    {problem.stat}
                                </div>
                                <p className="text-gray-600 leading-relaxed">
                                    {problem.description}
                                </p>
                            </motion.div>
                        )
                    })}
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    className="mt-16 max-w-2xl mx-auto text-center"
                >
                    <p className="text-lg text-gray-700 font-medium">
                        Without real-time alerts and proactive monitoring, you're flying blind—
                        reacting to losses instead of preventing them.
                    </p>
                </motion.div>
            </div>
        </section>
    )
}

