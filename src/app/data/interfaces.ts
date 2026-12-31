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

export type RoleName = "Mentor" | "Volunteer" | "Partner" | "Sponsor";

export interface Role {
  name: RoleName;
  description: string;
  href: string;
  newTab: boolean;
}
