import { useState } from "react"
import { motion } from "framer-motion"
import { Link, useNavigate } from "react-router-dom"
import { ArrowLeft, CheckCircle, Mail, Phone, Building2, User, MessageSquare } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Navigation } from "./Navigation"

export function RequestDemoPage() {
    const navigate = useNavigate()
    const [formData, setFormData] = useState({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        company: "",
        jobTitle: "",
        message: "",
        newsletter: false
    })

    const [isSubmitting, setIsSubmitting] = useState(false)
    const [isSubmitted, setIsSubmitted] = useState(false)
    const [errors, setErrors] = useState<Record<string, string>>({})

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value, type } = e.target
        const checked = (e.target as HTMLInputElement).checked

        setFormData(prev => ({
            ...prev,
            [name]: type === "checkbox" ? checked : value
        }))

        // Clear error when user starts typing
        if (errors[name]) {
            setErrors(prev => {
                const newErrors = { ...prev }
                delete newErrors[name]
                return newErrors
            })
        }
    }

    const validateForm = () => {
        const newErrors: Record<string, string> = {}

        if (!formData.firstName.trim()) {
            newErrors.firstName = "First name is required"
        }

        if (!formData.lastName.trim()) {
            newErrors.lastName = "Last name is required"
        }

        if (!formData.email.trim()) {
            newErrors.email = "Email is required"
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            newErrors.email = "Please enter a valid email address"
        }

        if (!formData.company.trim()) {
            newErrors.company = "Company name is required"
        }

        if (!formData.jobTitle.trim()) {
            newErrors.jobTitle = "Job title is required"
        }

        setErrors(newErrors)
        return Object.keys(newErrors).length === 0
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()

        if (!validateForm()) {
            return
        }

        setIsSubmitting(true)

        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1500))

        setIsSubmitting(false)
        setIsSubmitted(true)
    }

    if (isSubmitted) {
        return (
            <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
                <Navigation />
                <div className="pt-32 pb-24 px-4">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ type: "spring", stiffness: 100 }}
                        className="max-w-2xl mx-auto text-center"
                    >
                        <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
                            className="mx-auto mb-8 w-20 h-20 rounded-full bg-gradient-to-r from-amber-500 to-amber-600 flex items-center justify-center shadow-xl"
                        >
                            <CheckCircle className="w-12 h-12 text-white" strokeWidth={2.5} />
                        </motion.div>

                        <h1 className="text-4xl md:text-5xl font-bold text-charcoal mb-4">
                            Thank you for your interest!
                        </h1>

                        <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                            We've received your demo request. Our team will reach out to you within 24 hours
                            to schedule a personalized demo of Lighthouse.
                        </p>

                        <div className="bg-cobalt-50 border border-cobalt-200 rounded-xl p-6 mb-8">
                            <p className="text-sm text-cobalt-700">
                                <strong>Next steps:</strong> Check your email ({formData.email}) for a confirmation
                                and our calendar link. We'll show you how Lighthouse can help protect your revenue.
                            </p>
                        </div>

                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Link to="/">
                                <Button
                                    className="bg-gradient-to-r from-cobalt-600 to-cobalt-700 hover:from-cobalt-700 hover:to-cobalt-800"
                                >
                                    Return to Home
                                </Button>
                            </Link>
                            <Button
                                variant="outline"
                                onClick={() => setIsSubmitted(false)}
                                className="border-2 border-cobalt-600 text-cobalt-600 hover:bg-cobalt-50"
                            >
                                Submit Another Request
                            </Button>
                        </div>
                    </motion.div>
                </div>
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
            <Navigation />

            <section className="pt-24 pb-16 px-4">
                <div className="container mx-auto max-w-4xl">
                    {/* Header */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="text-center mb-12"
                    >
                        <button
                            onClick={() => navigate(-1)}
                            className="inline-flex items-center gap-2 text-cobalt-600 hover:text-cobalt-700 font-medium mb-6 transition-colors"
                        >
                            <ArrowLeft className="w-4 h-4" />
                            Back
                        </button>

                        <h1 className="text-4xl md:text-5xl font-bold text-charcoal mb-4">
                            Request a Demo
                        </h1>
                        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                            See how Lighthouse can help you protect revenue with real-time alerts and
                            proactive risk management. Schedule a personalized demo today.
                        </p>
                    </motion.div>

                    {/* Form */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                    >
                        <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-xl border border-gray-200 p-8 md:p-12">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                                {/* First Name */}
                                <div>
                                    <Label htmlFor="firstName">
                                        First Name <span className="text-red-500">*</span>
                                    </Label>
                                    <div className="relative">
                                        <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                                        <Input
                                            id="firstName"
                                            name="firstName"
                                            type="text"
                                            value={formData.firstName}
                                            onChange={handleChange}
                                            placeholder="John"
                                            className={errors.firstName ? "border-red-500 focus:ring-red-500 pl-12" : "pl-12"}
                                            required
                                        />
                                    </div>
                                    {errors.firstName && (
                                        <p className="mt-1 text-sm text-red-500">{errors.firstName}</p>
                                    )}
                                </div>

                                {/* Last Name */}
                                <div>
                                    <Label htmlFor="lastName">
                                        Last Name <span className="text-red-500">*</span>
                                    </Label>
                                    <div className="relative">
                                        <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                                        <Input
                                            id="lastName"
                                            name="lastName"
                                            type="text"
                                            value={formData.lastName}
                                            onChange={handleChange}
                                            placeholder="Doe"
                                            className={errors.lastName ? "border-red-500 focus:ring-red-500 pl-12" : "pl-12"}
                                            required
                                        />
                                    </div>
                                    {errors.lastName && (
                                        <p className="mt-1 text-sm text-red-500">{errors.lastName}</p>
                                    )}
                                </div>

                                {/* Email */}
                                <div>
                                    <Label htmlFor="email">
                                        Email <span className="text-red-500">*</span>
                                    </Label>
                                    <div className="relative">
                                        <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                                        <Input
                                            id="email"
                                            name="email"
                                            type="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            placeholder="john.doe@company.com"
                                            className={errors.email ? "border-red-500 focus:ring-red-500 pl-12" : "pl-12"}
                                            required
                                        />
                                    </div>
                                    {errors.email && (
                                        <p className="mt-1 text-sm text-red-500">{errors.email}</p>
                                    )}
                                </div>

                                {/* Phone */}
                                <div>
                                    <Label htmlFor="phone">Phone</Label>
                                    <div className="relative">
                                        <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                                        <Input
                                            id="phone"
                                            name="phone"
                                            type="tel"
                                            value={formData.phone}
                                            onChange={handleChange}
                                            placeholder="+1 (555) 123-4567"
                                            className="pl-12"
                                        />
                                    </div>
                                </div>

                                {/* Company */}
                                <div>
                                    <Label htmlFor="company">
                                        Company <span className="text-red-500">*</span>
                                    </Label>
                                    <div className="relative">
                                        <Building2 className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                                        <Input
                                            id="company"
                                            name="company"
                                            type="text"
                                            value={formData.company}
                                            onChange={handleChange}
                                            placeholder="Acme Inc."
                                            className={errors.company ? "border-red-500 focus:ring-red-500 pl-12" : "pl-12"}
                                            required
                                        />
                                    </div>
                                    {errors.company && (
                                        <p className="mt-1 text-sm text-red-500">{errors.company}</p>
                                    )}
                                </div>

                                {/* Job Title */}
                                <div>
                                    <Label htmlFor="jobTitle">
                                        Job Title <span className="text-red-500">*</span>
                                    </Label>
                                    <Input
                                        id="jobTitle"
                                        name="jobTitle"
                                        type="text"
                                        value={formData.jobTitle}
                                        onChange={handleChange}
                                        placeholder="VP of Risk Management"
                                        className={errors.jobTitle ? "border-red-500 focus:ring-red-500" : ""}
                                        required
                                    />
                                    {errors.jobTitle && (
                                        <p className="mt-1 text-sm text-red-500">{errors.jobTitle}</p>
                                    )}
                                </div>
                            </div>

                            {/* Message */}
                            <div className="mb-6">
                                <Label htmlFor="message">
                                    <MessageSquare className="inline w-4 h-4 mr-2 mb-1" />
                                    Additional Information (Optional)
                                </Label>
                                <Textarea
                                    id="message"
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    placeholder="Tell us about your use case, transaction volume, or any specific questions..."
                                    rows={4}
                                />
                            </div>

                            {/* Newsletter Checkbox */}
                            <div className="mb-8">
                                <label className="flex items-start gap-3 cursor-pointer">
                                    <input
                                        type="checkbox"
                                        name="newsletter"
                                        checked={formData.newsletter}
                                        onChange={handleChange}
                                        className="mt-1 w-4 h-4 rounded border-gray-300 text-cobalt-600 focus:ring-cobalt-500 focus:ring-offset-0"
                                    />
                                    <span className="text-sm text-gray-600">
                                        I'd like to receive updates about Lighthouse features, case studies, and industry insights.
                                    </span>
                                </label>
                            </div>

                            {/* Submit Button */}
                            <Button
                                type="submit"
                                size="lg"
                                disabled={isSubmitting}
                                className="w-full bg-gradient-to-r from-cobalt-600 to-cobalt-700 hover:from-cobalt-700 hover:to-cobalt-800 text-white shadow-lg hover:shadow-xl transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {isSubmitting ? (
                                    <span className="flex items-center gap-2">
                                        <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                                        Submitting...
                                    </span>
                                ) : (
                                    "Request Demo"
                                )}
                            </Button>

                            <p className="mt-4 text-center text-sm text-gray-500">
                                By submitting this form, you agree to our{" "}
                                <a href="#" className="text-cobalt-600 hover:underline">Privacy Policy</a>
                                {" "}and{" "}
                                <a href="#" className="text-cobalt-600 hover:underline">Terms of Service</a>.
                            </p>
                        </form>
                    </motion.div>
                </div>
            </section>
        </div>
    )
}

