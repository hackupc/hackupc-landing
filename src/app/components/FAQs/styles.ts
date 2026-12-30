import Image from "next/image";
import styled, { keyframes } from "styled-components";
import { DesignWidth, scaled } from "@/app/genericComponents/tokens";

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
  background-image: url("/FAQs/background.svg");
  background-position: top center;
  background-size: ${scaled(1930)} auto;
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

// The plate SVGs have preserveAspectRatio="none", so they stretch with long questions
export const Question = styled.button<{ $plate: number }>`
  display: flex;
  align-items: center;
  gap: ${scaled(33)};
  width: 100%;
  min-height: ${scaled(160)};
  padding: ${scaled(32)} ${scaled(50)} ${scaled(52)} ${scaled(44)};
  border: none;
  color: inherit;
  background: url("/FAQs/plate_${(props) => props.$plate}.svg") center / 100%
    100% no-repeat;
  font: inherit;
  font-size: max(15px, ${scaled(31)});
  font-weight: 700;
  line-height: 1.2;
  text-align: left;
  cursor: pointer;
`;

// A plus sign that loses its vertical line when open
export const ToggleIcon = styled.span<{ $isOpen: boolean }>`
  position: relative;
  flex-shrink: 0;
  width: ${scaled(29)};
  height: ${scaled(29)};

  &::before,
  &::after {
    content: "";
    position: absolute;
    top: 50%;
    left: 0;
    width: 100%;
    height: ${scaled(3.7)};
    border-radius: ${scaled(2)};
    background-color: #29abe2;
    transform: translateY(-50%);
    transition: transform 0.3s ease;
  }

  &::after {
    transform: translateY(-50%)
      rotate(${(props) => (props.$isOpen ? "0deg" : "90deg")});
  }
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
