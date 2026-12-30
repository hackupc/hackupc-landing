import { FAQs } from "@/app/data/interfaces";
import FaqItem from "./FaqItem";
import { Block, BlockTitle } from "./styles";

const PlateCount = 5;

type Props = {
  title: string;
  faqs: FAQs[];
  openFaqId: number | null;
  onToggle: (id: number, question: HTMLElement) => void;
};

export default function FaqBlock({ title, faqs, openFaqId, onToggle }: Props) {
  return (
    <Block>
      <BlockTitle data-slide>{title}</BlockTitle>
      {faqs.map((faq, index) => (
        <FaqItem
          key={faq.id}
          faq={faq}
          plate={(index % PlateCount) + 1}
          isOpen={openFaqId === faq.id}
          onToggle={(question) => onToggle(faq.id, question)}
        />
      ))}
    </Block>
  );
}
