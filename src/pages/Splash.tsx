import { EncryptedText } from "@/components/ui/encrypted-text";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

const Splash = () => {
  const navigate = useNavigate();
  const [showContinue, setShowContinue] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setShowContinue(true), 10000);
    return () => clearTimeout(t);
  }, []);

  const handleContinue = () => {
    if (showContinue) navigate("/welcome");
  };

  return (
    <div
      className="min-h-screen w-full flex flex-col items-center justify-center cursor-pointer relative px-6"
      style={{ backgroundColor: "#FFF4EA" }}
      onClick={handleContinue}
    >
      <p
        className="text-center font-serif text-4xl md:text-6xl lg:text-7xl"
        style={{ color: "#000000" }}
      >
        <EncryptedText
          text="Welcome to my Page, Hello!"
          encryptedClassName="text-neutral-400"
          revealedClassName="text-black"
          revealDelayMs={140}
          scrambleSpeedMs={50}
        />
      </p>

      <div
        className={`absolute bottom-16 transition-opacity duration-700 ${
          showContinue ? "opacity-100" : "opacity-0"
        }`}
      >
        <p className="font-serif text-lg md:text-xl text-black/70">
          Click anywhere to continue
        </p>
      </div>
    </div>
  );
};

export default Splash;