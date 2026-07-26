
import { contractorLogos } from "@/data/contractor-images";

type LogoItem = {
  src: string;
  bg: "white" | "black";
};

const logos: LogoItem[] = (() => {
  const all = Object.values(contractorLogos).map((logo) => ({
    src: logo.src,
    bg: logo.bg,
  }));
  const white = all.filter((logo) => logo.bg === "white");
  const black = all.filter((logo) => logo.bg === "black");
  const interleaved: LogoItem[] = [];

  while (white.length || black.length) {
    if (white.length) interleaved.push(white.shift()!);
    if (black.length) interleaved.push(black.shift()!);
  }

  return interleaved;
})();

export const LogosAnimation: React.FC = () => {
  
  const doubledLogos = [...logos, ...logos];

  return (
    <>

      <div className="logo-slider-container">
        <div className="logo-slider-track">
          {doubledLogos.map((logo, index) => (
            <div
              key={index}
              className="logo-slider-item"
              style={{
                backgroundColor: logo.bg === "white" ? "#ffffff" : "#0f172a",
                borderColor: logo.bg === "white" ? "rgba(15, 23, 42, 0.08)" : "rgba(255, 255, 255, 0.15)",
              }}
            >
              <img
                src={logo.src}
                alt={`Client logo ${index + 1}`}
                className="logo-slider-image"
              />
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default LogosAnimation;