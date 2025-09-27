import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";

const Navbar = () => {
	const [isOpen, setIsOpen] = useState(false);
	const location = useLocation();

	const navigation = [
		{ name: "Home", href: "/" },
		{ name: "About Us", href: "/about" },
		{ name: "Services", href: "/services" },
		{ name: "Products", href: "/products" },
		{ name: "Contact", href: "/contact" },
	];

	const isActive = (path: string) => location.pathname === path;

	return (
		<nav className="relative bg-background/95 backdrop-blur-md border-b border-border/50 z-50 shadow-medium">
			<div className="mx-auto px-6 mobile:px-8 desktop:px-10">
				<div className="flex justify-between items-center h-16 py-2">
					{/* Logo */}
					<div className="flex-shrink-0">
						<Link
							to="/"
							className="flex items-center group rounded-lg transition-all duration-200"
							aria-label="ACGIL - Go to homepage"
						>
							<span className="text-xl font-bold text-foreground group-hover:text-primary transition-colors duration-200 tracking-wide">
								ACGIL
							</span>
						</Link>
					</div>

					{/* Desktop Navigation */}
					<div className="hidden desktop:block">
						<div className="rounded-full px-2 py-2">
							<div className="flex items-center space-x-1">
								{navigation.map((item) => (
									<Link key={item.name} to={item.href}>
										<Button
											variant="nav"
											className={`px-5 py-2.5 rounded-full font-medium text-sm transition-all duration-300 ${
												isActive(item.href)
													? "text-white bg-primary hover:bg-primary/80 hover:text-white shadow-soft"
													: "text-foreground hover:text-white hover:bg-primary hover:shadow-soft"
											}`}
										>
											{item.name}
										</Button>
									</Link>
								))}
							</div>
						</div>
					</div>

					{/* CTA Button - Desktop */}
					<div className="hidden desktop:block">
						<Button
							variant="cta"
							size="sm"
							className="relative rounded-full px-8 py-3 font-semibold text-sm bg-primary hover:bg-primary/90 text-white shadow-md hover:shadow-lg transition-all duration-200 group border border-primary/20 hover:scale-100"
						>
							Learn more
						</Button>
					</div>

					{/* Mobile menu button */}
					<div className="desktop:hidden">
						<Button
							variant="secondary"
							size="default"
							onClick={() => setIsOpen(!isOpen)}
							aria-label="Toggle menu"
							className="rounded-xl"
						>
							{isOpen ? (
								<X className="h-14 w-14" />
							) : (
								<Menu className="h-14 w-14" />
							)}
						</Button>
					</div>
				</div>
			</div>

			{/* Mobile menu */}
			<div
				className={`desktop:hidden border-t fixed top-18 shadow-lg left-0 h-screen bg-white border-border/30 bg-background/98 backdrop-blur-md rounded-b-2xl transition-all duration-300 ease-in-out overflow-hidden ${
					isOpen
						? "max-h-96 opacity-100 transform translate-y-0"
						: "max-h-0 opacity-0 transform -translate-y-4"
				}`}
			>
				<div className="px-6 pt-4 pb-6 space-y-2">
					{navigation.map((item) => (
						<Link
							key={item.name}
							to={item.href}
							onClick={() => setIsOpen(false)}
						>
							<Button
								variant="nav"
								className={`w-full my-1 justify-start px-4 py-3 rounded-xl font-medium text-sm transition-all duration-300 ${
									isActive(item.href)
										? "text-white bg-primary hover:bg-primary/80 hover:text-white shadow-soft"
										: "text-foreground hover:text-white hover:bg-primary hover:shadow-soft"
								}`}
							>
								{item.name}
							</Button>
						</Link>
					))}
					<div className="pt-4">
						<Button
							variant="cta"
							className="relative w-full rounded-xl font-semibold text-sm bg-primary hover:bg-primary/90 text-white shadow-md hover:shadow-lg transition-all duration-200 group border border-primary/20 hover:scale-100"
							onClick={() => setIsOpen(false)}
						>
							Learn More
						</Button>
					</div>
				</div>
			</div>
		</nav>
	);
};

export default Navbar;
