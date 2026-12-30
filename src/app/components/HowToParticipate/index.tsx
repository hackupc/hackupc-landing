import { Fragment } from "react";
import { roles } from "@/app/data/roles_data";
import { montserrat } from "@/app/genericComponents/fonts";
import InnerShadow from "@/app/genericComponents/InnerShadow";
import RoleCard from "./RoleCard";
import { roleLooks } from "./roleLooks";
import { Band, Container, Title, Wave } from "./styles";

export default function HowToParticipate() {
  return (
    <Container id="howtoparticipate" className={montserrat.className}>
      <InnerShadow id="title-shadow" offsetY={2} blur={2} opacity={0.6} />
      <InnerShadow id="text-shadow" offsetY={2} blur={2} opacity={0.4} />
      <Title>How to Participate</Title>
      {roles.map((role) => (
        <Fragment key={role.name}>
          <Band {...roleLooks[role.name].band} alt="" />
          <RoleCard role={role} />
        </Fragment>
      ))}
      <Wave src="/HowToParticipate/wave.svg" width={785} height={210} alt="" />
    </Container>
  );
}
