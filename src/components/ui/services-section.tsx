import { Button } from "@/components/ui/button";
import {
	Zap,
	Shield,
	Cpu,
	Globe,
	ArrowRight,
	ChevronRight,
} from "lucide-react";

const ServicesSection = () => {
	const services = [
		{
			icon: Zap,
			title: "Digital Transformation",
			description:
				"Modernize your business processes with cutting-edge digital solutions that drive efficiency and growth.",
			color: "text-brand-blue-600",
			bgColor: "bg-brand-blue-50",
			borderColor: "border-brand-blue-200",
		},
		{
			icon: Shield,
			title: "Cybersecurity Solutions",
			description:
				"Protect your digital assets with comprehensive security frameworks and 24/7 monitoring services.",
			color: "text-brand-green-600",
			bgColor: "bg-brand-green-50",
			borderColor: "border-brand-green-200",
		},
		{
			icon: Cpu,
			title: "AI & Machine Learning",
			description:
				"Harness the power of artificial intelligence to automate processes and gain valuable insights.",
			color: "text-brand-purple-600",
			bgColor: "bg-brand-purple-50",
			borderColor: "border-brand-purple-200",
		},
		{
			icon: Globe,
			title: "Cloud Infrastructure",
			description:
				"Scale your operations with reliable, secure, and cost-effective cloud computing solutions.",
			color: "text-brand-orange-600",
			bgColor: "bg-brand-orange-50",
			borderColor: "border-brand-orange-200",
		},
	];

	return (
		<section className="py-16 tablet:py-20 bg-gradient-to-b from-background to-muted/30">
			<div className="mx-auto px-4 mobile:px-6 desktop:px-8">
				{/* Section Header */}
				<div className="text-center mb-12 tablet:mb-16">
					<h2 className="text-2xl mobile:text-3xl tablet:text-4xl desktop:text-5xl font-bold text-foreground mb-4 animate-fade-in-up">
						Core Services
					</h2>
					<p className="text-sm tablet:text-base text-muted-foreground max-w-3xl mx-auto leading-relaxed animate-fade-in-up-delay">
						We provide comprehensive technology solutions tailored to meet your
						business needs and drive sustainable growth in the digital age.
					</p>
				</div>

				{/* Services Grid */}
				<div className="grid mobile:grid-cols-2 desktop:grid-cols-4 gap-6 tablet:gap-8">
					{services.map((service, index) => {
						const Icon = service.icon;
						return (
							<div
								key={index}
								className={`group relative overflow-hidden border-2 ${service.borderColor} hover:border-primary/30 transition-all duration-300 hover:shadow-lg hover:-translate-y-1 bg-white/50 backdrop-blur-sm rounded-lg p-6 animate-fade-in-up-delay-2`}
								style={{ animationDelay: `${index * 0.1}s` }}
							>
								{/* Icon */}
								<div className="text-center mb-4">
									<div
										className={`w-16 h-16 ${service.bgColor} rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300 shadow-sm`}
									>
										<Icon className={`h-8 w-8 ${service.color}`} />
									</div>
								</div>

								{/* Title */}
								<div className="text-center mb-3">
									<h3 className="text-xl tablet:text-2xl font-semibold group-hover:text-primary transition-colors">
										{service.title}
									</h3>
								</div>

								{/* Description */}
								<div className="text-center">
									<p className="text-sm tablet:text-base text-muted-foreground leading-relaxed">
										{service.description}
									</p>
								</div>

								{/* Hover effect overlay */}
								<div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg"></div>
							</div>
						);
					})}
				</div>

				{/* Bottom CTA */}
				<div className="text-center mt-12 tablet:mt-16 animate-fade-in-up-delay-2">
					<p className="text-sm tablet:text-base mobile:text-lg desktop:text-xl text-muted-foreground mb-6 max-w-2xl mx-auto">
						Ready to transform your business with our innovative solutions?
					</p>

					<div className="flex flex-col mobile:flex-row gap-4 tablet:gap-6 justify-center items-center animate-fade-in-up-delay-2">
						<Button
							variant="hero"
							size="lg"
							className="group relative overflow-hidden bg-gradient-to-r from-primary to-primary/90 hover:from-primary/90 hover:to-primary shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-100"
						>
							<span className="relative z-10 flex items-center">
								Explore All Services
								<ArrowRight className="ml-2 h-4 w-4 mobile:h-5 mobile:w-5 group-hover:translate-x-1 transition-transform duration-300" />
							</span>
						</Button>
						<Button
							variant="default"
							size="lg"
							className="group border border-primary hover:border-primary hover:bg-primary hover:text-white transition-all duration-300 hover:shadow-lg"
						>
							Schedule Consultation
						</Button>
					</div>
				</div>
			</div>
		</section>
	);
};

export default ServicesSection;
