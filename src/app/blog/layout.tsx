import Banner from "@/components/Banner";
import Footer from "@/components/Footer";

export default function BlogLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <main
            id="content"
            className="mx-auto w-full max-w-7xl px-5 py-3 sm:px-6 lg:px-8 flex flex-col min-h-dvh"
        >
            <Banner />
            <div className="flex-grow max-w-3xl mx-auto w-full pt-10 sm:pt-16 pb-20">
                {children}
            </div>
            <Footer />
        </main>
    );
}
