import Invitation from "@/components/Btype/Invitation";
import Main from "@/components/Btype/Main";
import WeddingDay from "@/components/Btype/WeddingDay";
import GroomAndBride from "@/components/Btype/GroomAndBride";
import Gallery from "@/components/Btype/Gallery";
import Infomation from "@/components/Btype/Infomation";
import Location from "@/components/Btype/Location";
import Parents from "@/components/Btype/Parents";
import IntroLoader from "@/components/Btype/IntroLoader";
import Footer from "@/components/Btype/Footer";

export default function BType() {
  return (
    <div className="text-center w-full max-w-[480px]">
      <IntroLoader />

      <main>
        <Main />
        <Invitation />
        <WeddingDay />
        <Parents />
        <GroomAndBride />
        <Gallery />
        <Infomation />
        <Location />
        <Footer />
      </main>
    </div>
  );
}
