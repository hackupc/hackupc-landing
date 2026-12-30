// Font sizes
export const TitleXXL: string = "78px";
export const TitleXL: string = "50px";
export const TitleL: string = "32px";
export const TitleM: string = "26px";
export const TitleS: string = "20px";
export const BodyText: string = "18px";
export const BodyTextMedium: string = "16px";
export const BodyTextSmall: string = "14px";

// Mobile font sizes
export const MobileTitleXL: string = "48px";
export const MobileTitleL: string = "32px";
export const MobileTitleM: string = "26px";
export const MobileTitleS: string = "20px";
export const MobileBodyText: string = "17px";
export const MobileBodyTextMedium: string = "14px";
export const MobileBodyTextSmall: string = "13px";

// Colors
export const Primary500: string = "#920967";
export const Primary400: string = "#D50195";
export const Primary300: string = "#FF32D3";
export const Primary200: string = "#FF60E4";
export const Primary100: string = "#FFC9F8";

export const Secondary500: string = "#136777";
export const Secondary400: string = "#02BCC9";
export const Secondary300: string = "#1EE7F2";
export const Secondary200: string = "#A3FBFE";
export const Secondary100: string = "#ECFFFE";

export const Neutral500: string = "#232F34";
export const Neutral400: string = "#4A6572";
export const Neutral300: string = "#88A7B7";
export const Neutral200: string = "#EAF7FF";
export const Neutral100: string = "#F9FDFF";

// Special Colors
export const BackgroundWithOpacity: string = "#231F20B3";

// Responsive breakpoints
export const MobilePixels: number = 640;
export const MobileBreakpoint: string = MobilePixels + "px";
export const MaxScreenSize: string = "1200px";

// Spacing
export const SpacingXXS: string = "4px";
export const SpacingXS: string = "8px";
export const SpacingS: string = "16px";
export const SpacingM: string = "32px";
export const SpacingL: string = "64px";
export const SpacingXL: string = "96px";
export const SpacingXXL: string = "160px";
export const SpacingXXXL: string = "240px";

// Edition theme, named by use.
export const ThemeBackground: string = "#D4C89A";
export const ThemeAccent: string = "#703B17";

export const DesignWidth: number = 785;

export const scaled = (px: number): string =>
  `min(${((px / DesignWidth) * 100).toFixed(3)}vw, ${px}px)`;
