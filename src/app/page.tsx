import { Banner } from "@/components/home/banner";
import { FeaturedStudios } from "@/components/home/featured-studios";
import { Categories } from "@/components/home/categories";
import { HowBookingWorks } from "@/components/home/how-booking-works";
import { HostGuarantee } from "@/components/home/host-guarantee";

export default function Home() {
  return (
    <>
      <main>
        <Banner />
        <FeaturedStudios />
        <Categories />
        <HowBookingWorks />
        <HostGuarantee />
      </main>
    </>
  );
}
