import { Role } from "@/app/data/interfaces";
import { roleLooks } from "./roleLooks";
import {
  ApplyButton,
  ButtonLabel,
  Card,
  Description,
  Frame,
  RoleTitle,
} from "./styles";

interface RoleCardProps {
  role: Role;
}

export default function RoleCard({ role }: RoleCardProps) {
  const { color, frame } = roleLooks[role.name];

  return (
    <Card>
      <Frame src={frame} fill alt="" />
      <RoleTitle $color={color}>{role.name}</RoleTitle>
      <Description>{role.description}</Description>
      <ApplyButton
        href={role.href}
        target={role.newTab ? "_blank" : undefined}
        aria-label={`Apply: ${role.name}`}
      >
        <ButtonLabel>Apply</ButtonLabel>
      </ApplyButton>
    </Card>
  );
}
