import Gallery from "@/components/Gallery";

export const metadata = {
  title: "Gallery | Oracle Dental Care",
  description: "View our clinic, facilities, and the high-quality care we provide.",
};

export default function GalleryPage() {
  return (
    <main style={{ paddingTop: '80px', minHeight: '100vh', backgroundColor: 'var(--off-white)' }}>
      <Gallery />
    </main>
  );
}
