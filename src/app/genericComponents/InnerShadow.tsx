import styled from "styled-components";

const HiddenSvg = styled.svg`
  position: absolute;
  width: 0;
  height: 0;
`;

interface InnerShadowProps {
  id: string;
  offsetY: number;
  blur: number;
  opacity: number;
}

// Inner shadow for text and images, which CSS doesn't have. Render it once and apply it to
// any element with `filter: url(#id)`. The values are the ones shown in Figma
export default function InnerShadow({
  id,
  offsetY,
  blur,
  opacity,
}: InnerShadowProps) {
  const blackWithOpacity = `0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 ${opacity} 0`;

  return (
    <HiddenSvg aria-hidden="true">
      <filter id={id} colorInterpolationFilters="sRGB">
        <feOffset in="SourceAlpha" dy={offsetY} />
        <feGaussianBlur stdDeviation={blur / 2} />
        <feComposite in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" />
        <feColorMatrix values={blackWithOpacity} />
        <feBlend in2="SourceGraphic" />
      </filter>
    </HiddenSvg>
  );
}
