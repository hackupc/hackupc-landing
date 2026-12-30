import { Fragment } from "react";
import { roles } from "@/app/data/roles_data";
import { montserrat } from "@/app/genericComponents/fonts";
import InnerShadow from "@/app/genericComponents/InnerShadow";
import Band from "./Band";
import RoleCard from "./RoleCard";
import { roleLooks } from "./roleLooks";
import { Container, Title, Wave } from "./styles";

export default function HowToParticipate() {
  return (
    <Container id="howtoparticipate" className={montserrat.className}>
      <InnerShadow id="title-shadow" offsetY={2} blur={2} opacity={0.6} />
      <InnerShadow id="title-shadow-large" offsetY={4} blur={4} opacity={0.6} />
      <InnerShadow id="text-shadow" offsetY={2} blur={2} opacity={0.4} />
      <InnerShadow id="text-shadow-large" offsetY={4} blur={4} opacity={0.4} />
      <Title>How to Participate</Title>
      {roles.map((role) => (
        <Fragment key={role.name}>
          <Band band={roleLooks[role.name].band} />
          <RoleCard role={role} />
        </Fragment>
      ))}
      <Wave src="/HowToParticipate/wave.svg" width={785} height={210} alt="" />
    </Container>
  );
}
