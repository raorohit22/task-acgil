import { useLocation } from "react-router-dom";
import { useEffect } from "react";

const NotFound = () => {
	const location = useLocation();

	useEffect(() => {
		console.error(
			"404 Error: User attempted to access non-existent route:",
			location.pathname
		);
	}, [location.pathname]);

	return (
		<div className="flex min-h-screen items-center justify-center bg-gray-100 px-4">
			<div className="text-center">
				<h1 className="mb-4 text-6xl font-bold text-foreground animate-fade-in-up">
					404
				</h1>
				<p className="mb-6 text-lg text-muted-foreground animate-fade-in-up-delay">
					Oops! Page not found
				</p>
				<a
					href="/"
					className="inline-block text-primary font-semibold underline hover:text-primary/80 transition-colors animate-fade-in-up-delay-2"
				>
					Return to Home
				</a>
			</div>
		</div>
	);
};

export default NotFound;
