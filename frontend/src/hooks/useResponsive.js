import { useState, useEffect } from 'react';

// Breakpoints matching common device sizes
const breakpoints = {
  xs: 480,   // Extra small phones
  sm: 640,   // Small phones
  md: 768,   // Tablets
  lg: 1024,  // Small laptops/tablets landscape
  xl: 1280,  // Desktops
  '2xl': 1536 // Large desktops
};

const useResponsive = () => {
  const [windowSize, setWindowSize] = useState({
    width: typeof window !== 'undefined' ? window.innerWidth : 1200,
    height: typeof window !== 'undefined' ? window.innerHeight : 800,
  });

  useEffect(() => {
    const handleResize = () => {
      setWindowSize({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };

    // Set initial size
    handleResize();

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const { width } = windowSize;

  return {
    // Window dimensions
    windowSize,
    width,
    height: windowSize.height,

    // Device type checks
    isMobile: width < breakpoints.md,
    isTablet: width >= breakpoints.md && width < breakpoints.lg,
    isDesktop: width >= breakpoints.lg,

    // Specific breakpoint checks
    isXs: width < breakpoints.xs,
    isSm: width < breakpoints.sm,
    isMd: width < breakpoints.md,
    isLg: width < breakpoints.lg,
    isXl: width < breakpoints.xl,
    is2xl: width >= breakpoints['2xl'],

    // Min-width checks (like CSS min-width media queries)
    isMinXs: width >= breakpoints.xs,
    isMinSm: width >= breakpoints.sm,
    isMinMd: width >= breakpoints.md,
    isMinLg: width >= breakpoints.lg,
    isMinXl: width >= breakpoints.xl,
    isMin2xl: width >= breakpoints['2xl'],

    // Breakpoint values for reference
    breakpoints,
  };
};

export default useResponsive;
