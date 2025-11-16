// MultiGallery.jsx
import React from "react";
import RepeatingTransition from "./RepeatingTransition";

const GallerySection = ({ title, firstRowImages, secondRowImages, effectDescription, effectConfig }) => {
  return (
    <div className="mb-10 md:mb-16 lg:mb-20">
      {/* Header */}
      <div className="mb-6 md:mb-8 lg:mb-12">
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-2 md:mb-3 font-owners text-center md:text-left">
          {title}
        </h1>
        <div className="text-center md:text-right text-sm md:text-base font-medium text-gray-800">
          {effectDescription}
        </div>
      </div>

      {/* First Row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-8 gap-2 sm:gap-3 md:gap-4 mb-1 md:mb-2">
        {firstRowImages.map((img, i) => (
          <div key={i} className="group overflow-hidden">
            <div className="aspect-[4/5] overflow-hidden relative">
              <RepeatingTransition 
                src={img.src} 
                label={img.label} 
                effectConfig={effectConfig}
              />
            </div>

            <div className="p-1 sm:p-2 text-center">
              <p className="text-xs sm:text-sm font-medium tracking-wide text-gray-900">
                {img.label}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Second Row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-8 gap-2 sm:gap-3 md:gap-4 mb-1 md:mb-2">
        {secondRowImages.map((img, i) => (
          <div key={i} className="group overflow-hidden">
            <div className="aspect-[4/5] overflow-hidden relative">
              <RepeatingTransition 
                src={img.src} 
                label={img.label} 
                effectConfig={effectConfig}
              />
            </div>

            <div className="p-1 sm:p-2 text-center">
              <p className="text-xs sm:text-sm font-medium tracking-wide text-gray-900">
                {img.label}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const MultiGallery = () => {
  // Effect configurations matching the original demo
  const effectConfigs = {
    shaneWeber: {
      // Effect 04: Quick upward motion with bold blending and smooth slow reveal
      clipPathDirection: "bottom-top",
      steps: 4,
      stepDuration: 0.25,
      stepInterval: 0.06,
      moverPauseBeforeExit: 0.2,
      moverEnterEase: "sine.in",
      moverExitEase: "expo",
      panelRevealEase: "expo",
      panelRevealDurationFactor: 4,
      moverBlendMode: "hard-light"
    },
    kaitoNakamo: {
      // Effect 01: Straight linear paths, smooth easing, clean timing, minimal rotation
      clipPathDirection: "top-bottom",
      steps: 6,
      stepDuration: 0.35,
      stepInterval: 0.05,
      moverPauseBeforeExit: 0.14,
      rotationRange: 0,
      wobbleStrength: 0,
      panelRevealEase: "sine.inOut",
      gridItemEase: "sine",
      moverEnterEase: "sine.in",
      moverExitEase: "sine",
      panelRevealDurationFactor: 2,
    },
    manikaJorge: {
      // Effect 02: Adjusts mover count, rotation, timing, and animation feel
      steps: 8,
      rotationRange: 7,
      stepInterval: 0.05,
      moverPauseBeforeExit: 0.25,
      moverEnterEase: "sine.in",
      moverExitEase: "power2",
      panelRevealEase: "power2"
    },
    angelaWong: {
      // Effect 03: Big arcs, smooth start, powerful snap, slow reveal
      steps: 10,
      stepDuration: 0.3,
      pathMotion: "sine",
      sineAmplitude: 300,
      clipPathDirection: "left-right",
      autoAdjustHorizontalClipPath: true,
      stepInterval: 0.07,
      moverPauseBeforeExit: 0.3,
      moverEnterEase: "sine",
      moverExitEase: "power4",
      panelRevealEase: "power4",
      panelRevealDurationFactor: 4
    }
  };

  // First Gallery Section - SHANE WEBER
  const gallery1FirstRow = [
    { src: "/img1.webp", label: "cirit — a04" },
    { src: "/img2.webp", label: "veil — k18" },
    { src: "/img3.webp", label: "ember — m45" },
    { src: "/img4.webp", label: "gleam — s12" },
    { src: "/img5.webp", label: "bloom — j29" },
    { src: "/img6.webp", label: "whisper — v87" },
    { src: "/img7.webp", label: "trace — z05" },
    { src: "/img8.webp", label: "flicker — q62" },
  ];

  const gallery1SecondRow = [
    { src: "/img9.webp", label: "grain — h71" },
    { src: "/img10.webp", label: "pulse — b90" },
    { src: "/img11.webp", label: "mist — l36" },
    { src: "/img12.webp", label: "shard — y22" },
    { src: "/img13.webp", label: "vapor — x79" },
    { src: "/img14.webp", label: "glow — f13" },
    { src: "/img15.webp", label: "flux — n48" },
    { src: "/img16.webp", label: "spire — c65" },
  ];

  // Second Gallery Section - KAITO NAKAMO
  const gallery2FirstRow = [
    { src: "/img17.webp", label: "drift — a04" },
    { src: "/img18.webp", label: "veil — k18" },
    { src: "/img19.webp", label: "ember — m45" },
    { src: "/img20.webp", label: "gleam — s12" },
    { src: "/img21.webp", label: "bloom — j29" },
    { src: "/img22.webp", label: "whisper — v87" },
    { src: "/img23.webp", label: "trace — z05" },
    { src: "/img24.webp", label: "flicker — c62" },
  ];

  const gallery2SecondRow = [
    { src: "/img25.webp", label: "grain — h71" },
    { src: "/img26.webp", label: "pulse — b90" },
    { src: "/img27.webp", label: "mist — l36" },
    { src: "/img28.webp", label: "shard — y22" },
    { src: "/img29.webp", label: "vapor — x79" },
    { src: "/img30.webp", label: "glow — f13" },
    { src: "/img31.webp", label: "flux — n48" },
    { src: "/img32.webp", label: "spire — c65" },
  ];

  // Third Gallery Section - MANIKA JORGE
  const gallery3FirstRow = [
    { src: "/img1.webp", label: "zenith — q12" },
    { src: "/img2.webp", label: "vortex — x45" },
    { src: "/img3.webp", label: "crystal — m78" },
    { src: "/img4.webp", label: "nebula — t23" },
    { src: "/img5.webp", label: "quantum — r56" },
    { src: "/img6.webp", label: "photon — s89" },
    { src: "/img7.webp", label: "matrix — u34" },
    { src: "/img8.webp", label: "nexus — w67" },
  ];

  const gallery3SecondRow = [
    { src: "/img9.webp", label: "aurora — p90" },
    { src: "/img10.webp", label: "sonic — b13" },
    { src: "/img12.webp", label: "plasma — d46" },
    { src: "/img13.webp", label: "cosmic — f79" },
    { src: "/img14.webp", label: "atomic — h02" },
    { src: "/img15.webp", label: "digital — j35" },
    { src: "/img16.webp", label: "virtual — l68" },
    { src: "/img17.webp", label: "neural — n91" },
  ];

  // Fourth Gallery Section - ANGELA WONG
  const gallery4FirstRow = [
    { src: "/img18.webp", label: "echo — m12" },
    { src: "/img18.webp", label: "haze — p88" },
    { src: "/img20.webp", label: "prism — t33" },
    { src: "/img21.webp", label: "shift — g45" },
    { src: "/img22.webp", label: "glint — y67" },
    { src: "/img23.webp", label: "phase — z23" },
    { src: "/img24.webp", label: "surge — c89" },
    { src: "/img25.webp", label: "orbit — r71" },
  ];

  const gallery4SecondRow = [
    { src: "/img26.webp", label: "luster — n55" },
    { src: "/img27.webp", label: "crest — w42" },
    { src: "/img28.webp", label: "swirl — s78" },
    { src: "/img29.webp", label: "spark — a66" },
    { src: "/img30.webp", label: "ripple — f34" },
    { src: "/img31.webp", label: "glow — a92" },
    { src: "/img32.webp", label: "wave — k17" },
    { src: "/img33.webp", label: "frost — v29" },
  ];

  return (
    <div className="min-h-screen bg-white py-6 sm:py-10 md:py-14 px-4 sm:px-6 md:px-10">
      <div className="max-w-7xl mx-auto">
        {/* First Gallery Section - SHANE WEBER */}
        <GallerySection
          title="SHANE WEBER"
          firstRowImages={gallery1FirstRow}
          secondRowImages={gallery1SecondRow}
          effectDescription="effect 04: quick upward motion with bold blending and smooth slow reveal. ●"
          effectConfig={effectConfigs.shaneWeber}
        />

        {/* Divider */}
        <div className="border-t border-gray-200 my-8 sm:my-12 md:my-16"></div>

        {/* Second Gallery Section - KAITO NAKAMO */}
        <GallerySection
          title="KAITO NAKAMO"
          firstRowImages={gallery2FirstRow}
          secondRowImages={gallery2SecondRow}
          effectDescription="effect 01: straight linear paths, smooth easing, clean timing, minimal rotation. ●"
          effectConfig={effectConfigs.kaitoNakamo}
        />

        {/* Divider */}
        <div className="border-t border-gray-200 my-8 sm:my-12 md:my-16"></div>

        {/* Third Gallery Section - MANIKA JORGE */}
        <GallerySection
          title="MANIKA JORGE"
          firstRowImages={gallery3FirstRow}
          secondRowImages={gallery3SecondRow}
          effectDescription="effect 02: adjusts mover count, rotation, timing, and animation feel. ●"
          effectConfig={effectConfigs.manikaJorge}
        />

        {/* Divider */}
        <div className="border-t border-gray-200 my-8 sm:my-12 md:my-16"></div>

        {/* Fourth Gallery Section - ANGELA WONG */}
        <GallerySection
          title="ANGELA WONG"
          firstRowImages={gallery4FirstRow}
          secondRowImages={gallery4SecondRow}
          effectDescription="effect 03: big arcs, smooth start, powerful snap, slow reveal. ●"
          effectConfig={effectConfigs.angelaWong}
        />
      </div>
    </div>
  );
};

export default MultiGallery;