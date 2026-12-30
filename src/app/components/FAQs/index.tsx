import {
  applications_faqs,
  hackupc_faqs,
  judges_faqs,
  teams_faqs,
  travel_faqs,
} from "@/app/data/faqs_data";
import { montserrat } from "@/app/genericComponents/fonts";
import FaqBlock from "./FaqBlock";
import {
  AnswerLink,
  AnswerPanel,
  Background,
  Block,
  BlockTitle,
  Branches,
  Container,
  Landscape,
  Title,
} from "./styles";
import { useOpenFaq } from "./useOpenFaq";

const blocks = [
  { title: "About HackUPC", faqs: hackupc_faqs },
  { title: "Travel Reimbursement", faqs: travel_faqs },
  { title: "Applications", faqs: applications_faqs },
  { title: "Teams", faqs: teams_faqs },
  { title: "Judges", faqs: judges_faqs },
];

export default function FAQs() {
  const { containerRef, openFaqId, toggleFaq } = useOpenFaq();

  return (
    <Container ref={containerRef} id="faqs" className={montserrat.className}>
      <Background />
      <Branches src="/FAQs/branches.svg" width={563} height={199} alt="" />
      <Title>FAQs</Title>

      {blocks.map((block) => (
        <FaqBlock
          key={block.title}
          {...block}
          openFaqId={openFaqId}
          onToggle={toggleFaq}
        />
      ))}

      <Block>
        <BlockTitle data-slide>What if I have another question?</BlockTitle>
        <AnswerPanel data-slide>
          <p>
            DM us on Instagram at @hackupc or, if you want to contact us via
            email, drop us a line at{" "}
            <AnswerLink href="mailto:contact@hackupc.com">
              contact@hackupc.com
            </AnswerLink>
          </p>
          <br />
          <p>
            If your issue is related to Travel Reimbursement, write us at{" "}
            <AnswerLink href="mailto:reimbursements@hackupc.com">
              reimbursements@hackupc.com
            </AnswerLink>
          </p>
        </AnswerPanel>
      </Block>

      <Landscape
        data-slide
        src="/FAQs/landscape.svg"
        width={789}
        height={496}
        alt=""
      />
    </Container>
  );
}
