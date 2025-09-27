import { Button } from "@/components/ui/button";
import { ArrowRight, Phone } from "lucide-react";

const CTASection = () => {
	return (
		<section className="py-20 bg-gradient-to-br from-primary via-primary/90 to-primary/80 relative overflow-hidden">
			{/* Background Pattern */}
			<div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent"></div>

			<div className="mx-auto px-4 mobile:px-6 desktop:px-8 relative z-10">
				<div className="text-center">
					<h2 className="text-2xl mobile:text-3xl tablet:text-4xl desktop:text-5xl font-bold text-white mb-6 animate-fade-in-up">
						Ready to Transform Your Business?
					</h2>

					<p className="text-sm tablet:text-base text-white/90 mb-10 max-w-3xl mx-auto leading-relaxed animate-fade-in-up-delay">
						Join hundreds of successful companies that trust ACGIL to deliver
						innovative technology solutions. Let's build the future together.
					</p>

					<div className="flex flex-col mobile:flex-row gap-4 tablet:gap-6 justify-center items-center animate-fade-in-up-delay-2">
						<Button
							variant="outline"
							size="lg"
							className="group bg-white text-primary border-white hover:bg-white/90 hover:text-primary font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
						>
							Get In Touch
							<ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform duration-300" />
						</Button>

						<Button
							variant="outline"
							size="lg"
							className="group bg-white text-primary border-white hover:bg-white/90 hover:text-primary font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
						>
							Explore More
							<ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform duration-300" />
						</Button>
					</div>

					{/* Trust indicators */}
					<div className="mt-12 grid grid-cols-2 tablet:grid-cols-4 gap-8 text-white/80">
						<div
							className="text-center animate-fade-in-up-delay-2"
							style={{ animationDelay: "0.1s" }}
						>
							<div className="text-xl font-bold text-white">ISO 27001</div>
							<div className="text-sm">Certified Security</div>
						</div>
						<div
							className="text-center animate-fade-in-up-delay-2"
							style={{ animationDelay: "0.2s" }}
						>
							<div className="text-xl font-bold text-white">99.9%</div>
							<div className="text-sm">Uptime Guarantee</div>
						</div>
						<div
							className="text-center animate-fade-in-up-delay-2"
							style={{ animationDelay: "0.3s" }}
						>
							<div className="text-xl font-bold text-white">15+</div>
							<div className="text-sm">Years Experience</div>
						</div>
						<div
							className="text-center animate-fade-in-up-delay-2"
							style={{ animationDelay: "0.4s" }}
						>
							<div className="text-xl font-bold text-white">Global</div>
							<div className="text-sm">Reach & Support</div>
						</div>
					</div>
				</div>
			</div>

			{/* Decorative elements */}
			<div className="absolute top-20 left-10 w-32 h-32 bg-white/5 rounded-full blur-2xl animate-pulse"></div>
			<div className="absolute bottom-20 right-10 w-40 h-40 bg-white/5 rounded-full blur-3xl animate-pulse delay-1000"></div>
			<div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-60 h-60 bg-white/3 rounded-full blur-3xl animate-pulse delay-500"></div>
		</section>
	);
};

export default CTASection;
