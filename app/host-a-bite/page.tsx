import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CreateBiteForm from "@/components/bites/CreateBiteForm";

export default function HostABitePage() {
  return (
    <>
      <Header />
      <CreateBiteForm mode="user" />
      <Footer />
    </>
  );
}