import { motion } from "framer-motion"
import {
    Accordion,
    AccordionItem,
    AccordionTrigger,
    AccordionContent,
} from "@/components/ui/accordion"

export function FAQSection() {
    const faqs = [
        {
            question: "How quickly can we integrate Lighthouse into our existing systems?",
            answer: "Most integrations take less than 24 hours. Lighthouse offers REST APIs and webhooks that connect with major payment processors, e-commerce platforms, and fraud prevention tools. Our team provides guided setup and documentation to ensure a smooth deployment.",
        },
        {
            question: "What kind of transactions does Lighthouse monitor?",
            answer: "Lighthouse monitors all payment transactions processed through your connected systems. Our anomaly detection algorithms analyze transaction patterns, velocity, amounts, geographic data, device fingerprinting, and behavioral signals to identify potential risk before it escalates.",
        },
        {
            question: "How does pricing work?",
            answer: "Lighthouse pricing is based on your transaction volume and monitoring needs. We offer tiered plans for small merchants through enterprise fintechs. Contact us for a custom quote tailored to your business size and risk profile.",
        },
        {
            question: "What data security measures does Lighthouse have in place?",
            answer: "Security is our top priority. Lighthouse is SOC 2 Type II compliant and follows industry best practices for data encryption, access controls, and audit logging. We use TLS 1.3 for data in transit and AES-256 encryption for data at rest. Your transaction data is never used for purposes other than risk detection and alerting.",
        },
        {
            question: "When will Phase 2 (Chargeback Management) be available?",
            answer: "We're actively developing our chargeback prevention and remediation features. Phase 2 will include dispute management workflows, evidence compilation tools, and automated win-rate optimization. Join our early access program or request a demo to stay updated on release timelines.",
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
                        Frequently asked
                        <br />
                        <span className="text-cobalt-600">questions</span>
                    </h2>
                    <p className="text-lg text-gray-600 leading-relaxed">
                        Everything you need to know about Lighthouse, integration, and getting started.
                    </p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="max-w-3xl mx-auto"
                >
                    <Accordion>
                        {faqs.map((faq, index) => (
                            <AccordionItem key={index} value={`faq-${index}`}>
                                <AccordionTrigger value={`faq-${index}`}>
                                    {faq.question}
                                </AccordionTrigger>
                                <AccordionContent value={`faq-${index}`}>
                                    {faq.answer}
                                </AccordionContent>
                            </AccordionItem>
                        ))}
                    </Accordion>
                </motion.div>
            </div>
        </section>
    )
}

