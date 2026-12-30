import { Icon, VerticalLine } from "./styles";

// A plus sign that loses its vertical line when open
export default function ToggleIcon({ isOpen }: { isOpen: boolean }) {
  return (
    <Icon viewBox="0 0 29 29" aria-hidden>
      <path d="M2 14.5h25" />
      <VerticalLine d="M14.5 2v25" $isOpen={isOpen} />
    </Icon>
  );
}
