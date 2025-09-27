import { Button } from "@/components/ui/button";
import { Mail, Phone, MapPin, Clock } from "lucide-react";

const Contact = () => {
	return (
		<div className="mx-auto px-4 mobile:px-6 desktop:px-8 pb-16">
			{/* Page Header */}
			<div className="text-center mb-16">
				<h1 className="text-2xl mobile:text-3xl tablet:text-4xl desktop:text-5xl font-bold text-foreground mb-6 animate-fade-in-up">
					Contact Us
				</h1>
				<p className="text-sm tablet:text-base text-muted-foreground max-w-3xl mx-auto animate-fade-in-up-delay">
					Ready to transform your business? Get in touch with our team of
					experts today.
				</p>
			</div>

			<div className="grid desktop:grid-cols-2 gap-12">
				{/* Contact Form */}
				<div className="bg-card rounded-2xl p-8 shadow-soft border-2 hover:border-primary/40 animate-fade-in-up-delay-2">
					<h2 className="text-2xl font-semibold text-foreground mb-6">
						Send Us a Message
					</h2>
					<form className="space-y-6">
						<div className="grid tablet:grid-cols-2 gap-4">
							<div>
								<label className="block text-sm font-medium text-foreground mb-2">
									First Name
								</label>
								<input
									type="text"
									className="w-full px-4 py-3 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary"
									placeholder="John"
								/>
							</div>
							<div>
								<label className="block text-sm font-medium text-foreground mb-2">
									Last Name
								</label>
								<input
									type="text"
									className="w-full px-4 py-3 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary"
									placeholder="Doe"
								/>
							</div>
						</div>

						<div>
							<label className="block text-sm font-medium text-foreground mb-2">
								Email Address
							</label>
							<input
								type="email"
								className="w-full px-4 py-3 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary"
								placeholder="john.doe@company.com"
							/>
						</div>

						<div>
							<label className="block text-sm font-medium text-foreground mb-2">
								Company
							</label>
							<input
								type="text"
								className="w-full px-4 py-3 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary"
								placeholder="Your Company Name"
							/>
						</div>

						<div>
							<label className="block text-sm font-medium text-foreground mb-2">
								Message
							</label>
							<textarea
								rows={6}
								className="w-full px-4 py-3 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary resize-none"
								placeholder="Tell us about your project or requirements..."
							/>
						</div>

						<Button
							variant="hero"
							size="lg"
							className="w-full bg-primary hover:bg-primary/90 text-white shadow-lg hover:shadow-xl transition-all duration-300"
						>
							Send Message
						</Button>
					</form>
				</div>

				{/* Contact Information */}
				<div className="space-y-8">
					{/* Get in Touch */}
					<div
						className="bg-card rounded-2xl p-8 shadow-soft border-2 hover:border-primary/40 animate-fade-in-up-delay-2"
						style={{ animationDelay: "0.1s" }}
					>
						<h2 className="text-2xl font-semibold text-foreground mb-6">
							Get In Touch
						</h2>
						<div className="space-y-6">
							{[
								{
									icon: Mail,
									label: "Email Us",
									lines: ["info@acgil.com", "sales@acgil.com"],
									bg: "bg-primary/10",
									color: "text-primary",
								},
								{
									icon: Phone,
									label: "Call Us",
									lines: ["+1 (555) 123-4567", "+1 (555) 987-6543"],
									bg: "bg-accent/10",
									color: "text-accent",
								},
								{
									icon: MapPin,
									label: "Visit Us",
									lines: [
										"123 Innovation Drive",
										"Tech Valley, CA 94000",
										"United States",
									],
									bg: "bg-success/10",
									color: "text-success",
								},
								{
									icon: Clock,
									label: "Business Hours",
									lines: [
										"Mon-Fri: 9AM - 6PM",
										"Sat: 10AM - 4PM",
										"Sun: Closed",
									],
									bg: "bg-warning/10",
									color: "text-warning",
								},
							].map((item, index) => (
								<div key={index} className="flex items-start">
									<div
										className={`w-12 h-12 ${item.bg} rounded-lg flex items-center justify-center mr-4`}
									>
										<item.icon className={`h-6 w-6 ${item.color}`} />
									</div>
									<div>
										<h3 className="font-medium text-foreground">
											{item.label}
										</h3>
										{item.lines.map((line, i) => (
											<p key={i} className="text-muted-foreground">
												{line}
											</p>
										))}
									</div>
								</div>
							))}
						</div>
					</div>

					{/* Schedule Consultation */}
					<div
						className="bg-gradient-to-br from-primary via-primary/90 to-primary/80 rounded-2xl p-8 text-white shadow-lg animate-fade-in-up-delay-2"
						style={{ animationDelay: "0.2s" }}
					>
						<h3 className="text-xl font-semibold mb-4">
							Schedule a Consultation
						</h3>
						<p className="text-white/90 mb-6">
							Ready to discuss your project? Book a free 30-minute consultation
							with our technology experts.
						</p>
						<Button
							variant="outline"
							className="bg-white text-primary border-white hover:bg-white/90 hover:text-primary font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
						>
							Book Consultation
						</Button>
					</div>
				</div>
			</div>
		</div>
	);
};

export default Contact;
