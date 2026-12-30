export type AnswerOptions =
  | {
      type: "Text";
      content: string;
    }
  | {
      type: "List" | "Enumeration";
      content: string;
      options: string[];
    }
  | {
      type: "Link";
      content: string;
      link: string;
    };

export interface FAQs {
  id: number;
  question: string;
  answer: AnswerOptions[];
}

export interface Role {
  name: string;
  description: string;
  href: string;
  newTab: boolean;
  color: string;
  frame: string;
  band: {
    src: string;
    width: number;
    height: number;
  };
}
