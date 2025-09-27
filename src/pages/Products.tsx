const Products = () => {
	const products = [
		{
			emoji: "🚀",
			title: "ACGIL Analytics Pro",
			description:
				"Advanced business intelligence platform with real-time analytics, predictive modeling, and interactive dashboards.",
			bg: "bg-primary/10",
		},
		{
			emoji: "🛡️",
			title: "SecureGuard Suite",
			description:
				"Comprehensive cybersecurity platform with AI-powered threat detection, automated response, and compliance management.",
			bg: "bg-accent/10",
		},
		{
			emoji: "☁️",
			title: "CloudOps Manager",
			description:
				"Multi-cloud management platform that simplifies deployment, monitoring, and optimization across cloud environments.",
			bg: "bg-success/10",
		},
		{
			emoji: "🤖",
			title: "AI Workflow Engine",
			description:
				"Intelligent automation platform that streamlines business processes using machine learning and natural language processing.",
			bg: "bg-warning/10",
		},
		{
			emoji: "📊",
			title: "DataVault Enterprise",
			description:
				"Secure data lake solution with advanced encryption, access controls, and seamless integration capabilities.",
			bg: "bg-primary/10",
		},
		{
			emoji: "🔗",
			title: "Integration Hub",
			description:
				"Universal integration platform that connects legacy systems with modern applications through APIs and microservices.",
			bg: "bg-accent/10",
		},
	];

	return (
		<div className="mx-auto px-4 mobile:px-6 desktop:px-8 pb-8">
			<div className="text-center mb-16">
				<h1 className="text-2xl mobile:text-3xl tablet:text-4xl desktop:text-5xl font-bold text-foreground mb-6 animate-fade-in-up">
					This is the Products Page
				</h1>
				<p className="text-sm tablet:text-base text-muted-foreground max-w-3xl mx-auto animate-fade-in-up-delay">
					Innovative software solutions and platforms designed to accelerate
					your digital transformation journey
				</p>
			</div>

			<div className="grid tablet:grid-cols-2 desktop:grid-cols-3 gap-8">
				{products.map((product, index) => (
					<div
						key={index}
						className="bg-card rounded-2xl p-8 shadow-soft hover-glow border-2 hover:border-primary/40 transition-all animate-fade-in-up-delay-2"
						style={{ animationDelay: `${index * 0.1}s` }}
					>
						<div
							className={`w-16 h-16 ${product.bg} rounded-2xl flex items-center justify-center mb-6`}
						>
							<span className="text-2xl">{product.emoji}</span>
						</div>
						<h3 className="text-xl tablet:text-2xl font-semibold text-foreground mb-4">
							{product.title}
						</h3>
						<p className="text-sm tablet:text-base text-muted-foreground mb-6">
							{product.description}
						</p>
						<div className="text-primary font-semibold text-sm tablet:text-base">
							Learn More →
						</div>
					</div>
				))}
			</div>

			<div
				className="text-center mt-16 animate-fade-in-up-delay-2"
				style={{ animationDelay: "0.6s" }}
			>
				<div className="bg-gradient-subtle rounded-2xl p-8 border border-border">
					<h2 className="text-xl tablet:text-2xl font-bold text-foreground mb-4">
						Custom Solutions Available
					</h2>
					<p className="text-sm tablet:text-base text-muted-foreground mb-6 max-w-2xl mx-auto">
						Don't see what you need? Our expert team can develop custom products
						tailored specifically to your business requirements and industry
						needs.
					</p>
					<button className="bg-primary text-primary-foreground px-8 py-3 rounded-lg font-semibold text-sm tablet:text-base hover:bg-primary/90 transition-colors shadow-soft hover:shadow-medium">
						Discuss Custom Solutions
					</button>
				</div>
			</div>
		</div>
	);
};

export default Products;
