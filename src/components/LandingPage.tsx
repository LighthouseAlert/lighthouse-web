import { Navigation } from "./Navigation"
import { HeroSection } from "./sections/HeroSection"
import { ProblemSection } from "./sections/ProblemSection"
import { SolutionSection } from "./sections/SolutionSection"
import { RoadmapSection } from "./sections/RoadmapSection"
import { SocialProofSection } from "./sections/SocialProofSection"
import { FAQSection } from "./sections/FAQSection"
import { FinalCTASection } from "./sections/FinalCTASection"

export function LandingPage() {
    return (
        <div className="min-h-screen">
            <Navigation />
            <main>
                <HeroSection />
                <ProblemSection />
                <div id="features">
                    <SolutionSection />
                </div>
                <div id="roadmap">
                    <RoadmapSection />
                </div>
                <div id="testimonials">
                    <SocialProofSection />
                </div>
                <div id="faq">
                    <FAQSection />
                </div>
                <FinalCTASection />
            </main>

            {/* Footer */}
            <footer className="bg-charcoal text-white py-12">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
                        <div>
                            <div className="flex items-center gap-2 mb-4">
                                <span className="text-xl font-bold">Lighthouse</span>
                            </div>
                            <p className="text-gray-400 text-sm leading-relaxed">
                                Proactive risk management and chargeback prevention for modern businesses.
                            </p>
                        </div>
                        <div>
                            <h4 className="font-semibold mb-4">Product</h4>
                            <ul className="space-y-2 text-sm text-gray-400">
                                <li><a href="#features" className="hover:text-white transition-colors">Features</a></li>
                                <li><a href="#roadmap" className="hover:text-white transition-colors">Roadmap</a></li>
                                <li><a href="#" className="hover:text-white transition-colors">Pricing</a></li>
                                <li><a href="#" className="hover:text-white transition-colors">API Docs</a></li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="font-semibold mb-4">Company</h4>
                            <ul className="space-y-2 text-sm text-gray-400">
                                <li><a href="#" className="hover:text-white transition-colors">About</a></li>
                                <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
                                <li><a href="#testimonials" className="hover:text-white transition-colors">Case Studies</a></li>
                                <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="font-semibold mb-4">Support</h4>
                            <ul className="space-y-2 text-sm text-gray-400">
                                <li><a href="#faq" className="hover:text-white transition-colors">FAQ</a></li>
                                <li><a href="#" className="hover:text-white transition-colors">Documentation</a></li>
                                <li><a href="#" className="hover:text-white transition-colors">Security</a></li>
                                <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
                            </ul>
                        </div>
                    </div>
                    <div className="border-t border-gray-700 pt-8 text-center text-sm text-gray-400">
                        <p>&copy; {new Date().getFullYear()} Lighthouse. All rights reserved.</p>
                    </div>
                </div>
            </footer>
        </div>
    )
}

