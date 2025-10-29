import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { Link, useLocation, useNavigate } from "react-router-dom"
import { AlertCircle as LighthouseIcon, Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Navigation() {
    const [isScrolled, setIsScrolled] = useState(false)
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
    const location = useLocation()
    const navigate = useNavigate()

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20)
        }
        window.addEventListener("scroll", handleScroll)
        return () => window.removeEventListener("scroll", handleScroll)
    }, [])

    const navLinks = [
        { label: "Features", href: "#features" },
        { label: "Roadmap", href: "#roadmap" },
        { label: "Testimonials", href: "#testimonials" },
        { label: "FAQ", href: "#faq" },
    ]

    const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
        e.preventDefault()

        // If we're not on the landing page, navigate there first
        if (location.pathname !== "/") {
            navigate("/", { state: { scrollTo: href } })
        } else {
            // We're already on landing page, just scroll
            const element = document.querySelector(href)
            if (element) {
                element.scrollIntoView({ behavior: "smooth", block: "start" })
            }
        }

        setIsMobileMenuOpen(false)
    }

    // Handle scroll after navigation to landing page
    useEffect(() => {
        if (location.pathname === "/" && (location.state as { scrollTo?: string })?.scrollTo) {
            const hash = (location.state as { scrollTo: string }).scrollTo
            setTimeout(() => {
                const element = document.querySelector(hash)
                if (element) {
                    element.scrollIntoView({ behavior: "smooth", block: "start" })
                }
                // Clear the state
                window.history.replaceState({}, document.title)
            }, 100)
        }
    }, [location])

    return (
        <motion.nav
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ type: "spring", stiffness: 100, damping: 20 }}
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled
                ? "bg-white/95 backdrop-blur-xl shadow-lg border-b border-gray-200/50"
                : "bg-white/70 backdrop-blur-xl"
                }`}
        >
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16 md:h-20">
                    {/* Logo with gradient */}
                    <Link
                        to="/"
                        className="flex items-center gap-2 group"
                        onClick={() => {
                            // Scroll to top when clicking logo
                            if (location.pathname === "/") {
                                window.scrollTo({ top: 0, behavior: "smooth" })
                            }
                        }}
                    >
                        <motion.div
                            className="p-1.5 rounded-xl bg-gradient-to-br from-cobalt-600 to-cobalt-700 shadow-lg"
                            whileHover={{ rotate: 360 }}
                            transition={{ duration: 0.6 }}
                        >
                            <LighthouseIcon className="w-5 h-5 md:w-6 md:h-6 text-white" strokeWidth={2.5} />
                        </motion.div>
                        <span className="text-xl md:text-2xl font-bold bg-gradient-to-r from-cobalt-600 to-cobalt-800 bg-clip-text text-transparent">
                            Lighthouse
                        </span>
                    </Link>

                    {/* Desktop Navigation with hover effects */}
                    <div className="hidden md:flex items-center gap-6">
                        {navLinks.map((link, index) => (
                            <motion.a
                                key={link.label}
                                href={link.href}
                                onClick={(e) => handleNavClick(e, link.href)}
                                initial={{ opacity: 0, y: -20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1 }}
                                className="relative text-gray-700 hover:text-cobalt-600 font-medium transition-colors text-sm px-2 py-1 group cursor-pointer"
                            >
                                {link.label}
                                <motion.span
                                    className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-cobalt-600 to-teal-500"
                                    whileHover={{ width: "100%" }}
                                    transition={{ duration: 0.3 }}
                                />
                            </motion.a>
                        ))}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.3 }}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            <Link to="/request-demo">
                                <Button
                                    size="sm"
                                    className="bg-gradient-to-r from-cobalt-600 to-cobalt-700 hover:from-cobalt-700 hover:to-cobalt-800 shadow-lg shadow-cobalt-600/30 hover:shadow-cobalt-600/40 transition-all duration-300"
                                >
                                    Request a Demo
                                </Button>
                            </Link>
                        </motion.div>
                    </div>

                    {/* Mobile Menu Button */}
                    <motion.button
                        className="md:hidden p-2 text-gray-700 rounded-lg hover:bg-gray-100 transition-colors"
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        aria-label="Toggle menu"
                        aria-expanded={isMobileMenuOpen}
                        whileTap={{ scale: 0.95 }}
                    >
                        <motion.div
                            animate={{ rotate: isMobileMenuOpen ? 180 : 0 }}
                            transition={{ duration: 0.3 }}
                        >
                            {isMobileMenuOpen ? (
                                <X className="w-6 h-6" />
                            ) : (
                                <Menu className="w-6 h-6" />
                            )}
                        </motion.div>
                    </motion.button>
                </div>

                {/* Mobile Menu with stagger */}
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                        className="md:hidden py-4 border-t border-gray-200/50 overflow-hidden"
                    >
                        <div className="flex flex-col gap-2">
                            {navLinks.map((link, index) => (
                                <motion.a
                                    key={link.label}
                                    href={link.href}
                                    onClick={(e) => handleNavClick(e, link.href)}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: index * 0.1 }}
                                    className="text-gray-700 hover:text-cobalt-600 font-medium transition-colors px-2 py-2 rounded-lg hover:bg-gray-50 cursor-pointer"
                                >
                                    {link.label}
                                </motion.a>
                            ))}
                            <motion.div
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: navLinks.length * 0.1 }}
                            >
                                <Link to="/request-demo" className="w-full">
                                    <Button className="w-full mt-2 bg-gradient-to-r from-cobalt-600 to-cobalt-700">
                                        Request a Demo
                                    </Button>
                                </Link>
                            </motion.div>
                        </div>
                    </motion.div>
                )}
            </div>
        </motion.nav>
    )
}

