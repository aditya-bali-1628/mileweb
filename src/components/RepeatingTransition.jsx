// RepeatingTransition.jsx
import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';

const RepeatingTransition = ({ src, label, effectConfig = {} }) => {
  const [showDetailPage, setShowDetailPage] = useState(false);
  const itemRef = useRef(null);
  const detailPageRef = useRef(null);
  const detailImageRef = useRef(null);
  const detailContentRef = useRef(null);
  const closeButtonRef = useRef(null);

  // Default configuration
  const defaultConfig = {
    clipPathDirection: 'top-bottom',
    autoAdjustHorizontalClipPath: true,
    steps: 6,
    stepDuration: 0.35,
    stepInterval: 0.05,
    moverPauseBeforeExit: 0.14,
    rotationRange: 0,
    wobbleStrength: 0,
    panelRevealEase: 'sine.inOut',
    gridItemEase: 'sine',
    moverEnterEase: 'sine.in',
    moverExitEase: 'sine',
    panelRevealDurationFactor: 2,
    clickedItemDurationFactor: 2,
    gridItemStaggerFactor: 0.3,
    moverBlendMode: false,
    pathMotion: 'linear',
    sineAmplitude: 50,
    sineFrequency: Math.PI,
  };

  const config = { ...defaultConfig, ...effectConfig };

  // Linear interpolation helper
  const lerp = (a, b, t) => a + (b - a) * t;

  // Get clip-paths for direction
  const getClipPathsForDirection = (direction) => {
    switch (direction) {
      case 'bottom-top':
        return {
          from: 'inset(0% 0% 100% 0%)',
          reveal: 'inset(0% 0% 0% 0%)',
          hide: 'inset(100% 0% 0% 0%)',
        };
      case 'left-right':
        return {
          from: 'inset(0% 100% 0% 0%)',
          reveal: 'inset(0% 0% 0% 0%)',
          hide: 'inset(0% 0% 0% 100%)',
        };
      case 'right-left':
        return {
          from: 'inset(0% 0% 0% 100%)',
          reveal: 'inset(0% 0% 0% 0%)',
          hide: 'inset(0% 100% 0% 0%)',
        };
      case 'top-bottom':
      default:
        return {
          from: 'inset(100% 0% 0% 0%)',
          reveal: 'inset(0% 0% 0% 0%)',
          hide: 'inset(0% 0% 100% 0%)',
        };
    }
  };

  // Generate motion path
  const generateMotionPath = (startRect, endRect, steps) => {
    const path = [];
    const fullSteps = steps + 2;
    const startCenter = {
      x: startRect.left + startRect.width / 2,
      y: startRect.top + startRect.height / 2,
    };
    const endCenter = {
      x: endRect.left + endRect.width / 2,
      y: endRect.top + endRect.height / 2,
    };

    for (let i = 0; i < fullSteps; i++) {
      const t = i / (fullSteps - 1);
      const width = lerp(startRect.width, endRect.width, t);
      const height = lerp(startRect.height, endRect.height, t);
      const centerX = lerp(startCenter.x, endCenter.x, t);
      const centerY = lerp(startCenter.y, endCenter.y, t);

      // Apply sine motion
      const sineOffset =
        config.pathMotion === 'sine'
          ? Math.sin(t * config.sineFrequency) * config.sineAmplitude
          : 0;

      // Add random wobble
      const wobbleX = (Math.random() - 0.5) * config.wobbleStrength;
      const wobbleY = (Math.random() - 0.5) * config.wobbleStrength;

      path.push({
        left: centerX - width / 2 + wobbleX,
        top: centerY - height / 2 + sineOffset + wobbleY,
        width,
        height,
      });
    }

    return path.slice(1, -1);
  };

  // Create mover style
  const createMoverStyle = (step, index, imgURL) => {
    const style = {
      backgroundImage: `url(${imgURL})`,
      position: 'fixed',
      left: step.left,
      top: step.top,
      width: step.width,
      height: step.height,
      clipPath: getClipPathsForDirection(config.clipPathDirection).from,
      zIndex: 9998 + index, // Below detail page but above everything else
      backgroundPosition: '50% 50%',
      backgroundSize: 'cover',
      rotationZ: gsap.utils.random(-config.rotationRange, config.rotationRange),
    };
    if (config.moverBlendMode) style.mixBlendMode = config.moverBlendMode;
    return style;
  };

  // Schedule cleanup
  const scheduleCleanup = (movers) => {
    const cleanupDelay =
      config.steps * config.stepInterval +
      config.stepDuration * 2 +
      config.moverPauseBeforeExit;
    gsap.delayedCall(cleanupDelay, () => {
      movers.forEach((m) => {
        if (m.parentNode) {
          m.parentNode.removeChild(m);
        }
      });
    });
  };

  // Animate the detail page entrance
  const animateDetailPageEntrance = () => {
    if (detailPageRef.current && detailImageRef.current && detailContentRef.current) {
      // First show the detail page immediately
      gsap.set(detailPageRef.current, { opacity: 1 });

      // Then animate the image and content
      gsap.fromTo(detailImageRef.current,
        { scale: 0.8, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.8, ease: 'power2.out', delay: 0.1 }
      );

      gsap.fromTo(detailContentRef.current,
        { y: 50, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, ease: 'power2.out', delay: 0.3 }
      );

      gsap.fromTo(closeButtonRef.current,
        { scale: 0, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.4, ease: 'back.out(1.7)', delay: 0.5 }
      );
    }
  };

  // Create and animate movers
  const createMoverAnimation = () => {
    const startEl = itemRef.current;
    if (!startEl) return;

    // Get the final position (center of screen for detail page)
    const endRect = {
      left: window.innerWidth / 2 - 300, // Approximate center position
      top: window.innerHeight / 2 - 200,
      width: 600,
      height: 400
    };

    // Generate path between start and end
    const path = generateMotionPath(
      startEl.getBoundingClientRect(),
      endRect,
      config.steps
    );

    const fragment = document.createDocumentFragment();
    const clipPaths = getClipPathsForDirection(config.clipPathDirection);

    // Create and animate movers
    path.forEach((step, index) => {
      const mover = document.createElement('div');
      mover.className = 'mover';
      gsap.set(mover, createMoverStyle(step, index, src));
      fragment.appendChild(mover);

      const delay = index * config.stepInterval;
      gsap
        .timeline({ delay })
        .fromTo(
          mover,
          { opacity: 0.4, clipPath: clipPaths.hide },
          {
            opacity: 1,
            clipPath: clipPaths.reveal,
            duration: config.stepDuration,
            ease: config.moverEnterEase,
          }
        )
        .to(
          mover,
          {
            clipPath: clipPaths.from,
            duration: config.stepDuration,
            ease: config.moverExitEase,
          },
          `+=${config.moverPauseBeforeExit}`
        );
    });

    // Insert all movers
    document.body.appendChild(fragment);

    // Schedule cleanup
    const movers = document.querySelectorAll('.mover');
    scheduleCleanup(movers);

    // Animate the clicked item
    gsap.to(startEl, {
      opacity: 0,
      scale: 0.8,
      duration: config.stepDuration * config.clickedItemDurationFactor,
      ease: config.gridItemEase,
    });
  };

  // Handle click - FIRST create page, THEN run animation
  const handleClick = () => {
    // Immediately show the detail page
    setShowDetailPage(true);

    // Small delay to ensure DOM is updated, then run animations
    setTimeout(() => {
      // Create mover animation
      createMoverAnimation();

      // Animate detail page entrance
      animateDetailPageEntrance();
    }, 50);
  };

  // Close detail page
  const closeDetailPage = () => {
    if (detailPageRef.current && detailImageRef.current && detailContentRef.current) {
      const tl = gsap.timeline({
        onComplete: () => {
          setShowDetailPage(false);

          // Reset the original item
          const startEl = itemRef.current;
          if (startEl) {
            gsap.to(startEl, {
              opacity: 1,
              scale: 1,
              duration: 0.3,
              ease: 'power2.out',
            });
          }
        }
      });

      tl.to(closeButtonRef.current, {
        scale: 0,
        opacity: 0,
        duration: 0.3,
        ease: 'power2.in'
      })
        .to(detailContentRef.current, {
          y: 50,
          opacity: 0,
          duration: 0.4,
          ease: 'power2.in'
        }, '-=0.2')
        .to(detailImageRef.current, {
          scale: 0.8,
          opacity: 0,
          duration: 0.5,
          ease: 'power2.in'
        }, '-=0.3')
        .to(detailPageRef.current, {
          opacity: 0,
          duration: 0.4,
          ease: 'power2.in'
        }, '-=0.2');
    } else {
      setShowDetailPage(false);
    }
  };

  // Handle Escape key to close detail page
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && showDetailPage) {
        closeDetailPage();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [showDetailPage]);

  // Clean up movers on unmount
  useEffect(() => {
    return () => {
      const movers = document.querySelectorAll('.mover');
      movers.forEach(mover => {
        if (mover.parentNode) {
          mover.parentNode.removeChild(mover);
        }
      });
    };
  }, []);

  return (
    <>
      <div
        ref={itemRef}
        className="relative w-full h-full bg-cover bg-center cursor-pointer transition-all duration-300 hover:opacity-80"
        style={{ backgroundImage: `url(${src})` }}
        onClick={handleClick}
      >
        {/* Overlay for better click target */}
        <div className="absolute inset-0 bg-transparent hover:bg-black hover:bg-opacity-10 transition-colors duration-300" />
      </div>

      {/* Detail Page */}
      {showDetailPage && (
        <div
          ref={detailPageRef}
          className="fixed inset-0 bg-white z-50 flex items-center justify-center p-4 sm:p-6 md:p-8"
          style={{ opacity: 0 }} // Start invisible, will be animated in
        >
          {/* Main Image */}
          <div
            ref={detailImageRef}
            className="relative w-full h-full max-w-full sm:max-w-4xl md:max-w-5xl lg:max-w-6xl max-h-[60vh] sm:max-h-[70vh] md:max-h-[80vh] bg-cover bg-center"
            style={{
              backgroundImage: `url(${src})`,
              backgroundSize: 'contain',
              backgroundRepeat: 'no-repeat',
              backgroundPosition: 'center'
            }}
          />

          {/* Content Overlay */}
          <div
            ref={detailContentRef}
            className="absolute bottom-2 sm:bottom-4 md:bottom-6 left-2 sm:left-4 md:left-6 bg-transparent text-white p-3 sm:p-4 md:p-6"
            style={{ opacity: 1 }}
          >
            <div className="text-left">
              <div className="text-base sm:text-lg md:text-xl font-light mb-1 text-black">{label}</div>

              <button
                onClick={closeDetailPage}
                className="text-red-600 text-xs sm:text-sm md:text-sm mt-1 sm:mt-2 opacity-90 hover:opacity-100 transition-opacity"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default RepeatingTransition;