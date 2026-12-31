import Image from "next/image";
import styled, { css, keyframes } from "styled-components";
import type { Position } from "./roleLooks";
import {
  DesignWidth,
  MobileBreakpoint,
  ThemeAccent,
  ThemeBackground,
  scaled,
} from "@/app/genericComponents/tokens";

// Inner shadow of the images. It can't go inside the SVGs: Safari draws them pixelated
const imageShadow = (id: string) => css`
  filter: url(#${id});

  @media (min-width: ${MobileBreakpoint}) {
    filter: url(#${id}-large);
  }
`;

// Section

export const Container = styled.section`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: ${scaled(52)};
  padding-top: ${scaled(135)};
  background-color: ${ThemeBackground};
  background-image: url("/HowToParticipate/texture.png");
  background-position: top;
  background-size: ${scaled(DesignWidth)} auto;
`;

export const Title = styled.h2`
  margin-bottom: ${scaled(23)};
  color: ${ThemeAccent};
  font-size: ${scaled(52)};
  font-weight: 700;
  line-height: 1;
  text-align: center;
  text-transform: uppercase;
  filter: url(#title-shadow);
`;

export const BandWrapper = styled.div`
  position: relative;
`;

// Drawn over the antennas, so the head hides where they start
export const BandImage = styled(Image)`
  position: relative;
  display: block;
  width: ${(props) => scaled(Number(props.width))};
  height: auto;
  ${imageShadow("title-shadow")}
`;

const sway = keyframes`
  from {
    transform: rotate(-12deg) scale(0.5);
  }
  to {
    transform: rotate(12deg) scale(0.5);
  }
`;

// $joint is the point of the band where the antenna meets the head, and $base is that
// same point inside the antenna image (in %): it rotates around it.
// It is drawn at double size and scaled down, because phones blur it when it rotates.
// The shadow is part of the image: a filter would be redrawn while it moves
export const Antenna = styled(Image)<{
  $joint: Position;
  $base: Position;
  $mirrored?: boolean;
}>`
  position: absolute;
  top: ${(props) => scaled(props.$joint.y)};
  left: ${(props) => scaled(props.$joint.x)};
  width: ${(props) => scaled(2 * Number(props.width))};
  height: auto;
  translate: ${(props) => `-${props.$base.x}% -${props.$base.y}%`};
  transform: scale(0.5);
  transform-origin: ${(props) => `${props.$base.x}% ${props.$base.y}%`};
  will-change: transform;
  animation: ${sway} 2s ease-in-out infinite;
  animation-direction: ${(props) =>
    props.$mirrored ? "alternate-reverse" : "alternate"};

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;

export const Wave = styled(Image)`
  display: block;
  width: 100%;
  height: auto;
`;

// Role card

export const Card = styled.article`
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: ${scaled(36)};
  width: ${scaled(675)};
  padding: ${scaled(52)} ${scaled(60)} ${scaled(43)};
`;

// The SVGs have preserveAspectRatio="none", so the frame stretches with the card.
// It is drawn over the text: pointer-events keeps the text selectable
export const Frame = styled(Image)`
  pointer-events: none;
  ${imageShadow("text-shadow")}
`;

// Sits in the gap of the frame's top line
export const RoleTitle = styled.h3<{ $color: string }>`
  position: absolute;
  top: 0;
  left: 50%;
  transform: translate(-50%, -50%);
  color: ${(props) => props.$color};
  font-size: ${scaled(41.5)};
  font-weight: 700;
  line-height: 1;
  text-transform: uppercase;
  filter: url(#text-shadow);
`;

export const Description = styled.p`
  color: #000000;
  font-size: max(14px, ${scaled(24)});
  line-height: 1;
  text-align: center;
  text-wrap: balance;
`;

// No filters here: they make the button flicker in Safari. The lines have the shadow in
// the image and the label uses a gradient
export const ApplyButton = styled.a`
  position: relative;
  width: ${scaled(431)};
  padding: ${scaled(15.5)} 0;
  color: ${ThemeAccent};
  font-size: ${scaled(31)};
  font-weight: 700;
  line-height: 1;
  text-align: center;
  text-transform: uppercase;
  background-image: url("/HowToParticipate/button_line.webp"),
    url("/HowToParticipate/button_line.webp");
  background-position: top, bottom;
  background-size: 100% ${scaled(10)};
  background-repeat: no-repeat;

  &:active {
    opacity: 0.75;
  }

  /* Only with a mouse: touch screens keep :hover after a tap */
  @media (hover: hover) {
    &:hover {
      opacity: 0.75;
    }
  }

  /* Larger touch area without changing the drawn size */
  &::after {
    content: "";
    position: absolute;
    inset: -8px 0;
  }
`;

export const ButtonLabel = styled.span`
  color: transparent;
  background: linear-gradient(rgb(0 0 0 / 40%) 15%, transparent 50%)
    ${ThemeAccent};
  background-clip: text;
`;
