import { useWindowDimensions } from 'react-native';

export interface ResponsiveInfo {
  width: number;
  height: number;
  isCompact: boolean;   // <= 444px
  isMobile: boolean;    // < 720px
  isTablet: boolean;    // 720px .. 1079px
  isDesktop: boolean;   // >= 1080px
  contentMaxWidth: number;
}

export function useResponsive(): ResponsiveInfo {
  const { width, height } = useWindowDimensions();

  const isCompact = width <= 444;
  const isMobile = width < 720;
  const isTablet = width >= 720 && width < 1080;
  const isDesktop = width >= 1080;

  return {
    width,
    height,
    isCompact,
    isMobile,
    isTablet,
    isDesktop,
    contentMaxWidth: isDesktop ? 1140 : isTablet ? 860 : width,
  };
}
