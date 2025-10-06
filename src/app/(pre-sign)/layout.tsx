import { Metadata } from 'next';
import { PreSignNavigation } from "@/components/layout/PreSignNavigation";

// Export metadata for better SEO
export const metadata: Metadata = {
  title: 'Astra | Learning Platform',
  description: 'Your personalized learning platform for academic success',
};

export default function PreSignLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-background">
      <PreSignNavigation />
      <main className="flex-1">
        {children}
      </main>
      <footer className="bg-[#FAF9F7] py-8 border-t border-[#E5E3E0]">
        <div className="max-w-[1400px] mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="font-poppins font-semibold text-lg mb-4">Astra</h3>
              <p className="text-sm text-[#6B6B6B]">Your personalized learning platform for academic success.</p>
            </div>
            <div>
              <h4 className="font-poppins font-medium text-sm mb-3">Company</h4>
              <ul className="space-y-2">
                <li><a href="/about" className="text-sm text-[#6B6B6B] hover:text-[#6B2D5C]">About Us</a></li>
                <li><a href="/careers" className="text-sm text-[#6B6B6B] hover:text-[#6B2D5C]">Careers</a></li>
                <li><a href="/contact" className="text-sm text-[#6B6B6B] hover:text-[#6B2D5C]">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-poppins font-medium text-sm mb-3">Resources</h4>
              <ul className="space-y-2">
                <li><a href="/blog" className="text-sm text-[#6B6B6B] hover:text-[#6B2D5C]">Blog</a></li>
                <li><a href="/support" className="text-sm text-[#6B6B6B] hover:text-[#6B2D5C]">Support</a></li>
                <li><a href="/faq" className="text-sm text-[#6B6B6B] hover:text-[#6B2D5C]">FAQ</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-poppins font-medium text-sm mb-3">Legal</h4>
              <ul className="space-y-2">
                <li><a href="/terms" className="text-sm text-[#6B6B6B] hover:text-[#6B2D5C]">Terms of Service</a></li>
                <li><a href="/privacy" className="text-sm text-[#6B6B6B] hover:text-[#6B2D5C]">Privacy Policy</a></li>
              </ul>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t border-[#E5E3E0]">
            <p className="text-sm text-[#6B6B6B]">© {new Date().getFullYear()} Astra. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}