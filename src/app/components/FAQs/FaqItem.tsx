import { memo } from "react";
import { FAQs } from "@/app/data/interfaces";
import Answer from "./Answer";
import {
  AnswerPanel,
  AnswerWrapper,
  Question,
  QuestionHeading,
} from "./styles";
import ToggleIcon from "./ToggleIcon";

type Props = {
  faq: FAQs;
  plate: number;
  isOpen: boolean;
  onToggle: (id: number, question: HTMLElement) => void;
};

function FaqItem({ faq, plate, isOpen, onToggle }: Props) {
  const answerId = `faq-answer-${faq.id}`;

  return (
    <div>
      <QuestionHeading>
        <Question
          data-slide
          type="button"
          $plate={plate}
          aria-expanded={isOpen}
          aria-controls={answerId}
          onClick={(event) => onToggle(faq.id, event.currentTarget)}
        >
          <ToggleIcon isOpen={isOpen} />
          {faq.question}
        </Question>
      </QuestionHeading>
      <AnswerWrapper id={answerId} $isOpen={isOpen}>
        <AnswerPanel>
          <Answer parts={faq.answer} />
        </AnswerPanel>
      </AnswerWrapper>
    </div>
  );
}

export default memo(FaqItem);
