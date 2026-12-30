import styled from "styled-components";
import React from "react";
import Image from "next/image";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEnvelope } from "@fortawesome/free-solid-svg-icons";
import {
  faFacebook,
  faGithub,
  faInstagram,
  faLinkedin,
  faMedium,
  faTwitch,
  faXTwitter,
  faYoutube,
} from "@fortawesome/free-brands-svg-icons";
import { WhiteContainer } from "@/app/genericComponents/General";
import { BlockTitle, SectionTitle } from "@/app/genericComponents/Typography";
import { montserrat } from "@/app/genericComponents/fonts";
import { MobilePixels } from "@/app/genericComponents/tokens";

const Colors = {
  Black: "#111111",
  SkyTop: "#7bc5f2",
  SkyBottom: "#b0e0fa",
  Icon: "rgba(91, 83, 64, 0.8)",
};

const DesignWidth = 789; //mobile
const u = (px: number) => `${((px / DesignWidth) * 100).toFixed(2)}cqw`;

const socials = [
  { name: "Email", url: "mailto:contact@hackupc.com", icon: faEnvelope },
  { name: "Twitter", url: "https://twitter.com/hackupc", icon: faXTwitter },
  {
    name: "Instagram",
    url: "https://www.instagram.com/hackupc/",
    icon: faInstagram,
  },
  {
    name: "Facebook",
    url: "https://www.facebook.com/hackupc",
    icon: faFacebook,
  },
  {
    name: "LinkedIn",
    url: "https://linkedin.com/company/hack-upc",
    icon: faLinkedin,
  },
  {
    name: "Youtube",
    url: "https://www.youtube.com/channel/UCiiRorGg59Xd5Sjj9bjIt-g",
    icon: faYoutube,
  },
  { name: "Twitch", url: "https://www.twitch.tv/hackersupc", icon: faTwitch },
  { name: "Medium", url: "https://medium.com/@hackupc", icon: faMedium },
  { name: "Github", url: "https://github.com/hackupc", icon: faGithub },
];

const SectionStyled = styled.div`
  background: linear-gradient(${Colors.SkyTop}, ${Colors.SkyBottom});
  color: ${Colors.Black};
  overflow: hidden;
`;

// falta desktop design
const Canvas = styled.div`
  position: relative;
  max-width: ${MobilePixels}px;
  margin: 0 auto;
  container-type: inline-size;
`;

const Ice = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  z-index: 1;
  pointer-events: none;

  img {
    display: block;
    width: 100%;
    height: auto;
  }
`;

const Content = styled.div`
  position: relative;
  padding: ${u(132)} ${u(66)} ${u(32)} ${u(65)};
`;

const Card = styled(WhiteContainer)`
  min-height: ${u(809)};
  padding: ${u(53)} 0 ${u(40)};
  box-shadow: none;
`;

const Bienne = styled.div`
  width: ${u(162)};

  img {
    display: block;
    width: 100%;
    height: auto;
  }
`;

const Title = styled(SectionTitle)`
  margin: ${u(83)} 0 0;
  font-size: ${u(40)};
  font-weight: 800;
  line-height: 1.2;
  text-transform: uppercase;
`;

const Subtitle = styled(BlockTitle)`
  margin-top: ${u(34)};
  font-size: calc(${u(24)} + 1px);
  line-height: 1.2;
  text-align: center;
`;

const SocialsList = styled.div`
  display: grid;
  grid-template-columns: repeat(6, ${u(78)});
  grid-auto-rows: ${u(70)};
  margin-top: ${u(71)};
`;

const SocialItem = styled.div`
  display: flex;
  justify-content: center;
  transition: transform 0.2s ease-in-out;

  &:nth-child(n + 7) {
    grid-column: span 2;
  }

  &:hover {
    transform: scale(1.2);
  }

  a {
    display: flex;
    align-items: center;
    justify-content: center;
    width: ${u(78)};
  }
`;

const SocialImage = styled(FontAwesomeIcon)`
  color: ${Colors.Icon};
  font-size: ${u(48)};
`;

export default function Socials() {
  return (
    <SectionStyled id="socials" className={montserrat.className}>
      <Canvas>
        <Content>
          <Card>
            <Bienne>
              <Image
                // falta canviar-ho pel bienne una vegada estigui dissenyat
                src="/Socials/bienne_falta_canviar_per_bienne_2027.svg"
                width={162}
                height={211}
                alt="Bienne"
              />
            </Bienne>
            <Title as="h2">
              Stay tuned, and
              <br />
              don&apos;t miss a bit
            </Title>
            <Subtitle as="p" color={Colors.Black}>
              Check our social media networks
            </Subtitle>
            <SocialsList>
              {socials.map((social) => (
                <SocialItem key={social.name}>
                  <a
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                  >
                    <SocialImage icon={social.icon} />
                  </a>
                </SocialItem>
              ))}
            </SocialsList>
          </Card>
        </Content>

        <Ice>
          <Image src="/Socials/gel.svg" width={789} height={564} alt="" />
        </Ice>
      </Canvas>
    </SectionStyled>
  );
}
