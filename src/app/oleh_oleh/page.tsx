import Header from "./header";
import Banner from "./banner";
import LeftAside from "./samping1";
import RightAside from "./samping2";
import MainContent from "./maincontent";
import LowContent from "./lowcontent";
import Footer from "./footer";
import "./layout.css";

export default function Page() {
  return (
    <div className="page">
      <Header />
      <Banner />
      <div className="middle">
        <LeftAside />
        <div className="maincolumn">
          <MainContent />
          <LowContent />
        </div>
        <RightAside />
      </div>
      <Footer />
    </div>
  );
}
