import Image from "next/image";
import styled from "styled-components";
import {
  DesignWidth,
  ThemeAccent,
  ThemeBackground,
  scaled,
} from "@/app/genericComponents/tokens";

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

export const Band = styled(Image)`
  display: block;
  width: ${(props) => scaled(Number(props.width))};
  height: auto;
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
  background-image: url("/HowToParticipate/button_line.svg"),
    url("/HowToParticipate/button_line.svg");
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
  filter: url(#text-shadow);
`;
