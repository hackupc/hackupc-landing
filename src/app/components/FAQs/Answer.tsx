import parse from "html-react-parser";
import { AnswerOptions } from "@/app/data/interfaces";
import { AnswerLink, AnswerList } from "./styles";

export default function Answer({ parts }: { parts: AnswerOptions[] }) {
  return parts.map((part, index) => {
    switch (part.type) {
      case "Text":
        return <span key={index}>{parse(part.content)}</span>;
      case "Link":
        return (
          <AnswerLink key={index} href={part.link} target="_blank">
            {part.content}
          </AnswerLink>
        );
      default:
        return (
          <div key={index}>
            {parse(part.content)}
            <AnswerList as={part.type === "Enumeration" ? "ol" : "ul"}>
              {part.options.map((option) => (
                <li key={option}>{parse(option)}</li>
              ))}
            </AnswerList>
          </div>
        );
    }
  });
}
