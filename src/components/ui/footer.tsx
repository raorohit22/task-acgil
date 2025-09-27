import { Facebook, Instagram, Linkedin, Twitter } from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => {
	const currentYear = new Date().getFullYear();

	return (
		<footer className="bg-foreground text-white">
			<div className="mx-auto px-4 mobile:px-6 desktop:px-8 py-12">
				<div className="grid grid-cols-1 tablet:grid-cols-3 gap-8 items-center">
					{/* Company Logo */}
					<div className="text-center tablet:text-left animate-fade-in-up">
						<div className="flex items-center justify-center tablet:justify-start mb-4">
							<span className="ml-3 text-xl font-bold">ACGIL</span>
						</div>
						<p className="text-sm text-white/80">
							Innovating Solutions for Tomorrow
						</p>
					</div>

					{/* Quick Links */}
					<div className="text-center animate-fade-in-up-delay">
						<div className="flex flex-wrap justify-center gap-6">
							<Link
								to="/privacy"
								className="text-sm text-white/80 hover:text-white transition-colors font-medium"
							>
								Privacy Policy
							</Link>
							<span className="text-white/40">|</span>
							<Link
								to="/terms"
								className="text-sm text-white/80 hover:text-white transition-colors font-medium"
							>
								Terms of Service
							</Link>
						</div>
					</div>

					{/* Social Media Icons */}
					<div className="text-center tablet:text-right animate-fade-in-up-delay-2">
						<div className="flex justify-center tablet:justify-end space-x-2">
							{/* Facebook */}
							<a
								href="#"
								className="relative w-12 h-12 bg-gradient-to-br from-brand-blue-500 via-brand-blue-600 to-brand-blue-700 rounded-2xl flex items-center justify-center hover:from-brand-blue-400 hover:via-brand-blue-500 hover:to-brand-blue-600 transition-all duration-500 group shadow-lg hover:shadow-2xl hover:-translate-y-2 hover:rotate-3 overflow-hidden"
								aria-label="Facebook"
							>
								<div className="absolute inset-0 bg-gradient-to-br from-white/0 via-white/10 to-white/20 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
								<Facebook className="h-7 w-7 text-white group-hover:scale-125 transition-transform duration-500 relative z-10" />
								<div className="absolute -inset-1 bg-gradient-to-r from-brand-blue-400 to-brand-blue-600 rounded-2xl opacity-0 group-hover:opacity-75 blur-sm transition-opacity duration-500"></div>
							</a>
							{/* Twitter */}
							<a
								href="#"
								className="relative w-12 h-12 bg-gradient-to-br from-brand-sky-400 via-brand-sky-500 to-brand-cyan-500 rounded-2xl flex items-center justify-center hover:from-brand-sky-300 hover:via-brand-sky-400 hover:to-brand-cyan-400 transition-all duration-500 group shadow-lg hover:shadow-2xl hover:-translate-y-2 hover:-rotate-3 overflow-hidden"
								aria-label="Twitter"
							>
								<div className="absolute inset-0 bg-gradient-to-br from-white/0 via-white/10 to-white/20 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
								<Twitter className="h-7 w-7 text-white group-hover:scale-125 transition-transform duration-500 relative z-10" />
								<div className="absolute -inset-1 bg-gradient-to-r from-brand-sky-300 to-brand-cyan-400 rounded-2xl opacity-0 group-hover:opacity-75 blur-sm transition-opacity duration-500"></div>
							</a>
							{/* LinkedIn */}
							<a
								href="#"
								className="relative w-12 h-12 bg-gradient-to-br from-brand-blue-700 via-brand-blue-800 to-brand-indigo-900 rounded-2xl flex items-center justify-center hover:from-brand-blue-600 hover:via-brand-blue-700 hover:to-brand-indigo-800 transition-all duration-500 group shadow-lg hover:shadow-2xl hover:-translate-y-2 hover:rotate-3 overflow-hidden"
								aria-label="LinkedIn"
							>
								<div className="absolute inset-0 bg-gradient-to-br from-white/0 via-white/10 to-white/20 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
								<Linkedin className="h-7 w-7 text-white group-hover:scale-125 transition-transform duration-500 relative z-10" />
								<div className="absolute -inset-1 bg-gradient-to-r from-brand-blue-600 to-brand-indigo-800 rounded-2xl opacity-0 group-hover:opacity-75 blur-sm transition-opacity duration-500"></div>
							</a>
							{/* Instagram */}
							<a
								href="#"
								className="relative w-12 h-12 bg-gradient-to-br from-brand-pink-500 via-brand-purple-500 to-brand-orange-500 rounded-2xl flex items-center justify-center hover:from-brand-pink-400 hover:via-brand-purple-400 hover:to-brand-orange-400 transition-all duration-500 group shadow-lg hover:shadow-2xl hover:-translate-y-2 hover:-rotate-3 overflow-hidden"
								aria-label="Instagram"
							>
								<div className="absolute inset-0 bg-gradient-to-br from-white/0 via-white/10 to-white/20 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
								<Instagram className="h-7 w-7 text-white group-hover:scale-125 transition-transform duration-500 relative z-10" />
								<div className="absolute -inset-1 bg-gradient-to-r from-brand-pink-400 via-brand-purple-400 to-brand-orange-400 rounded-2xl opacity-0 group-hover:opacity-75 blur-sm transition-opacity duration-500"></div>
							</a>
						</div>
					</div>
				</div>

				{/* Bottom Bar - Copyright */}
				<div className="border-t border-white/20 mt-8 pt-6 animate-fade-in-up-delay-2">
					<div className="text-left">
						<h4 className="text-sm text-white/80 font-semibold mb-3">
							Notice about copy content
						</h4>
						<div className="space-y-2 text-xs text-white/60 mb-4">
							<p>
								All contents of this website are protected by copyright of
								ACGIL.
							</p>
							<p>
								Website contents may not be modified, distributed, posted,
								transmitted or reproduced in any manner for any other purpose
								without our permission.
							</p>
						</div>
						<p className="text-sm text-white/60">
							© {currentYear} ACGIL. All rights reserved.
						</p>
					</div>
				</div>
			</div>
		</footer>
	);
};

export default Footer;
