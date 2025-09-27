import { Zap, Shield, Cpu, Globe, ArrowRight } from "lucide-react";

const Services = () => {
	return (
		<div className="mx-auto px-4 mobile:px-6 desktop:px-8 pb-8">
			<div className="text-center mb-16">
				<h1 className="text-2xl mobile:text-3xl tablet:text-4xl desktop:text-5xl font-bold text-foreground mb-6 animate-fade-in-up">
					This is the Services Page
				</h1>
				<p className="text-sm tablet:text-base text-muted-foreground max-w-3xl mx-auto animate-fade-in-up-delay">
					Comprehensive technology solutions designed to transform your business
					and drive sustainable growth
				</p>
			</div>

			<div className="grid lg:grid-cols-2 gap-8">
				{[
					{
						icon: Zap,
						title: "Digital Transformation",
						description:
							"Transform your business operations with modern digital solutions that improve efficiency, reduce costs, and enhance customer experiences.",
						items: [
							"Process Automation",
							"Legacy System Modernization",
							"Digital Workflow Optimization",
							"Change Management Support",
						],
						bg: "from-brand-blue-500 to-brand-blue-600",
					},
					{
						icon: Shield,
						title: "Cybersecurity Solutions",
						description:
							"Protect your digital assets with comprehensive security frameworks, threat monitoring, and incident response capabilities.",
						items: [
							"Security Assessments",
							"24/7 Threat Monitoring",
							"Compliance Management",
							"Incident Response Planning",
						],
						bg: "from-brand-green-500 to-brand-green-600",
					},
					{
						icon: Cpu,
						title: "AI & Machine Learning",
						description:
							"Harness the power of artificial intelligence to automate processes, gain insights, and make data-driven decisions that propel your business forward.",
						items: [
							"Predictive Analytics",
							"Natural Language Processing",
							"Computer Vision Solutions",
							"Custom AI Model Development",
						],
						bg: "from-brand-purple-500 to-brand-purple-600",
					},
					{
						icon: Globe,
						title: "Cloud Infrastructure",
						description:
							"Scale your operations with reliable, secure, and cost-effective cloud computing solutions tailored to your specific needs.",
						items: [
							"Cloud Migration Services",
							"Multi-Cloud Architecture",
							"DevOps Implementation",
							"Performance Optimization",
						],
						bg: "from-brand-orange-500 to-brand-orange-600",
					},
				].map((service, index) => {
					const Icon = service.icon;
					return (
						<div
							key={index}
							className={`group bg-card rounded-2xl p-8 shadow-soft hover:shadow-xl border-2 hover:border-primary/40 transition-all duration-300 hover:-translate-y-1 animate-fade-in-up-delay-2`}
							style={{ animationDelay: `${index * 0.1}s` }}
						>
							<div className="flex items-center mb-6">
								<div
									className={`w-16 h-16 bg-gradient-to-br ${service.bg} rounded-2xl flex items-center justify-center mr-4 group-hover:scale-110 transition-transform duration-300 shadow-lg`}
								>
									<Icon className="h-8 w-8 text-white" />
								</div>
								<h2 className="text-xl tablet:text-2xl font-semibold text-foreground group-hover:text-primary transition-colors">
									{service.title}
								</h2>
							</div>
							<p className="text-sm tablet:text-base text-muted-foreground mb-6 leading-relaxed">
								{service.description}
							</p>
							<ul className="space-y-3 text-sm tablet:text-base text-muted-foreground mb-6">
								{service.items.map((item, i) => (
									<li key={i} className="flex items-center">
										<div className="w-2 h-2 bg-primary rounded-full mr-3"></div>
										{item}
									</li>
								))}
							</ul>
							<div className="flex items-center text-primary font-semibold group-hover:text-primary/80 transition-colors text-sm tablet:text-base">
								<span>Learn More</span>
								<ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform duration-300" />
							</div>
						</div>
					);
				})}
			</div>

			<div
				className="text-center mt-16 animate-fade-in-up-delay-2"
				style={{ animationDelay: "0.4s" }}
			>
				<div className="bg-gradient-to-br from-primary via-primary/90 to-primary/80 rounded-2xl p-8 text-white shadow-lg">
					<h2 className="text-xl tablet:text-2xl font-bold mb-4">
						Ready to Get Started?
					</h2>
					<p className="text-sm tablet:text-base text-white/90 mb-6">
						Contact us today to discuss how our services can transform your
						business
					</p>
					<button className="bg-white text-primary px-8 py-3 rounded-lg font-semibold text-sm tablet:text-base hover:bg-white/90 hover:text-primary shadow-md hover:shadow-lg transition-all duration-300">
						Schedule Consultation
					</button>
				</div>
			</div>
		</div>
	);
};

export default Services;
