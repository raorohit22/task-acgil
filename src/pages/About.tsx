const About = () => {
	return (
		<div className="max-w-4xl mx-auto px-4 mobile:px-6 desktop:px-8 pb-16">
			{/* Page Header */}
			<div className="text-center mb-12">
				<h1 className="text-2xl mobile:text-3xl tablet:text-4xl desktop:text-5xl font-bold text-foreground mb-4 animate-fade-in-up">
					About Us
				</h1>
				<p className="text-sm tablet:text-base text-muted-foreground animate-fade-in-up-delay">
					Leading the future of technology innovation
				</p>
			</div>

			{/* Content Sections */}
			<div className="prose prose-lg max-w-none">
				{/* Our Mission */}
				<div className="bg-card rounded-2xl p-8 shadow-soft mb-8 border-2 hover:border-primary/40 animate-fade-in-up-delay-2">
					<h2 className="text-xl tablet:text-2xl font-semibold text-foreground mb-4">
						Our Mission
					</h2>
					<p className="text-muted-foreground leading-relaxed">
						At ACGIL, we are dedicated to empowering businesses through
						innovative technology solutions. Our mission is to bridge the gap
						between complex technology and practical business needs, delivering
						solutions that drive growth, efficiency, and competitive advantage.
					</p>
				</div>

				{/* Our Vision */}
				<div
					className="bg-card rounded-2xl p-8 shadow-soft mb-8 border-2 hover:border-primary/40 animate-fade-in-up-delay-2"
					style={{ animationDelay: "0.1s" }}
				>
					<h2 className="text-xl tablet:text-2xl font-semibold text-foreground mb-4">
						Our Vision
					</h2>
					<p className="text-muted-foreground leading-relaxed">
						To be the global leader in technology transformation, recognized for
						our commitment to innovation, excellence, and sustainable business
						practices. We envision a future where technology seamlessly
						integrates with human potential to create unprecedented
						opportunities.
					</p>
				</div>

				{/* Our Values */}
				<div
					className="bg-card rounded-2xl p-8 shadow-soft border-2 hover:border-primary/40 animate-fade-in-up-delay-2"
					style={{ animationDelay: "0.2s" }}
				>
					<h2 className="text-xl tablet:text-2xl font-semibold text-foreground mb-6">
						Our Values
					</h2>
					<div className="grid tablet:grid-cols-2 gap-6">
						{[
							{
								title: "Innovation",
								description:
									"Continuously pushing boundaries to deliver cutting-edge solutions.",
								delay: "0.3s",
							},
							{
								title: "Excellence",
								description:
									"Committed to the highest standards in everything we do.",
								delay: "0.4s",
							},
							{
								title: "Integrity",
								description:
									"Building trust through transparent and ethical practices.",
								delay: "0.5s",
							},
							{
								title: "Collaboration",
								description:
									"Working together to achieve extraordinary results.",
								delay: "0.6s",
							},
						].map((value, index) => (
							<div
								key={index}
								className="animate-fade-in-up-delay-2"
								style={{ animationDelay: value.delay }}
							>
								<h3 className="font-medium text-foreground mb-2">
									{value.title}
								</h3>
								<p className="text-muted-foreground">{value.description}</p>
							</div>
						))}
					</div>
				</div>
			</div>
		</div>
	);
};

export default About;
