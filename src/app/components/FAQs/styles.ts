import Image from "next/image";
import styled, { keyframes } from "styled-components";
import {
  DesignWidth,
  MobileBreakpoint,
  scaled,
} from "@/app/genericComponents/tokens";

// Section

export const Container = styled.section`
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: ${scaled(64)};
  padding-top: ${scaled(152)};
  overflow: hidden;
  overflow-anchor: none; /* useOpenFaq handles the scroll */
  color: #000000;
  background-color: #9ed8f4;
  isolation: isolate;

  /* Own layers, so sliding doesn't redraw them */
  [data-slide] {
    will-change: transform;
  }
`;

export const Background = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  z-index: -1;
  width: 100%;
  height: 10000px;
  background-image: url("/FAQs/background.svg");
  background-position: top center;
  background-size: ${scaled(1930)} auto;
  will-change: transform;

  /* Same drawing as an image: phones take too long to draw the SVG */
  @media (max-width: ${MobileBreakpoint}) {
    background-image: url("/FAQs/background_mobile.webp");
    background-size: ${scaled(789)} auto;
  }
`;

// Comes down from the section above
export const Branches = styled(Image)`
  position: absolute;
  top: 0;
  left: 50%;
  width: ${scaled(563)};
  height: auto;
  margin-left: calc(-1 * ${scaled(220)});
`;

export const Title = styled.h2`
  position: relative;
  font-size: ${scaled(49)};
  font-weight: 700;
  line-height: 1;
  text-align: center;
  text-transform: uppercase;
`;

export const Landscape = styled(Image)`
  display: block;
  width: 100%;
  height: auto;
`;

// Block of questions

export const Block = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${scaled(29)};
  width: ${scaled(DesignWidth)};
  padding: 0 ${scaled(31)};
`;

export const BlockTitle = styled.h3`
  font-size: ${scaled(39.5)};
  font-weight: 700;
  letter-spacing: 0.03em;
  line-height: 1.2;
  text-transform: uppercase;
`;

// Question

export const QuestionHeading = styled.h4`
  font: inherit;
`;

export const Question = styled.button`
  display: block;
  width: 100%;
  padding: 0;
  border: none;
  color: inherit;
  background: none;
  font: inherit;
  text-align: left;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent; /* no blue flash on touch */
`;

const float = keyframes`
  from {
    transform: translateY(${scaled(6)});
  }
  to {
    transform: translateY(calc(-1 * ${scaled(6)}));
  }
`;

export const Plate = styled.span<{
  $image: number;
  $order: number;
  $isOpen: boolean;
}>`
  display: flex;
  align-items: center;
  gap: ${scaled(24)};
  min-height: ${scaled(160)};
  padding: ${scaled(32)} ${scaled(50)} ${scaled(52)} ${scaled(44)};
  background: url("/FAQs/plate_${(props) => props.$image}.svg") center / 100%
    100% no-repeat;
  font-size: max(15px, ${scaled(31)});
  font-weight: 700;
  line-height: 1.2;
  animation: ${float} ${(props) => 2.4 + (props.$order % 4) * 0.25}s ease-in-out
    ${(props) => props.$order * -0.9}s infinite alternate;
  animation-play-state: ${(props) => (props.$isOpen ? "paused" : "running")};

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;

// Rounded to whole pixels: with decimals each icon is drawn a bit differently.
// It has its own layer, so the animation doesn't redraw the plate
export const Icon = styled.svg`
  flex-shrink: 0;
  width: ${scaled(48)};
  width: round(${scaled(48)}, 1px);
  aspect-ratio: 1;
  fill: none;
  stroke: #29abe2;
  stroke-width: 2.6;
  stroke-linecap: round;
  stroke-linejoin: round;
  will-change: transform;

  @media (prefers-reduced-motion: reduce) {
    * {
      transition: none !important;
    }
  }
`;

// The arms melt one after the other, and freeze again when it closes
export const SnowflakeArm = styled.path<{ $isOpen: boolean; $order: number }>`
  transform: scale(${(props) => (props.$isOpen ? 0 : 1)});
  opacity: ${(props) => (props.$isOpen ? 0 : 1)};
  transition:
    transform 0.35s ease-in-out,
    opacity 0.35s ease-in;
  transition-delay: ${(props) =>
    props.$order * 0.03 + (props.$isOpen ? 0 : 0.12)}s;
`;

// Grows from the center while the arms melt
export const MinusLine = styled.path<{ $isOpen: boolean }>`
  stroke-width: 3.2;
  transform: scaleX(${(props) => (props.$isOpen ? 1 : 0)});
  opacity: ${(props) => (props.$isOpen ? 1 : 0)};
  transition:
    transform 0.3s ease-out,
    opacity 0.15s linear;
  transition-delay: ${(props) => (props.$isOpen ? 0.2 : 0)}s;
`;

// Answer

const appear = keyframes`
  from {
    opacity: 0;
  }
`;

export const AnswerWrapper = styled.div<{ $isOpen: boolean }>`
  display: ${(props) => (props.$isOpen ? "block" : "none")};
  animation: ${appear} 0.4s ease-out;
`;

export const AnswerPanel = styled.div`
  margin: ${scaled(29)} ${scaled(20)} 0;
  padding: ${scaled(23)} ${scaled(16)};
  border-radius: 10px;
  background-color: rgb(255 255 255 / 60%);
  font-size: max(14px, ${scaled(24)});
  line-height: 1.2;
  overflow-wrap: anywhere;
`;

export const AnswerLink = styled.a`
  color: inherit;
  font-weight: 600;
  text-decoration: underline;
`;

export const AnswerList = styled.ul`
  margin: 0.5em 0 1em;
  padding-left: 1.5em;
`;
