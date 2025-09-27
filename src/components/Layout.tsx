import Navbar from '@/components/ui/navbar';
import Footer from '@/components/ui/footer';

interface LayoutProps {
    children: React.ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
    return (
        <div className="min-h-screen bg-background">
            <Navbar />
            <main className="pt-8">
                {children}
            </main>
            <Footer />
        </div>
    );
};

export default Layout;
