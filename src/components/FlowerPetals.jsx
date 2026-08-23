import Particles from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";

export default function FlowerPetals() {
  const init = async (engine) => {
    await loadSlim(engine);
  };

  return (
    <Particles
      init={init}
      options={{
        fullScreen: {
          enable: true,
          zIndex: -1,
        },
        particles: {
          number: {
            value: 40,
          },
          color: {
            value: "#FFD700",
          },
          move: {
            enable: true,
            speed: 2,
            direction: "bottom",
          },
          shape: {
            type: "circle",
          },
          size: {
            value: 5,
          },
        },
      }}
    />
  );
}