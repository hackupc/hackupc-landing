import styled, { keyframes } from "styled-components";
import Image from "next/image";
import { montserrat } from "@/app/genericComponents/fonts";
import { Body, SectionTitle } from "@/app/genericComponents/Typography";
import { MobilePixels } from "@/app/genericComponents/tokens";

const Colors = {
  Black: "#000000",
  Sand: "#f2edd3",
  Ground: "#d4c89a",
};

const DesignWidth = 785; //mobile
const u = (px: number) => `${((px / DesignWidth) * 100).toFixed(2)}cqw`;

// bird animation crosses screen
const birdStart = `calc(-50vw + var(--col) / 2 - ${u(660)})`;
const birdEnd = `calc(50vw + var(--col) / 2 - ${u(572)})`;

const fly = keyframes`
  0% { transform: translate(${birdStart}, 0); }
  25% { transform: translate(calc((3 * ${birdStart} + ${birdEnd}) / 4), ${u(
    -24,
  )}); }
  50% { transform: translate(calc((${birdStart} + ${birdEnd}) / 2), 0); }
  75% { transform: translate(calc((${birdStart} + 3 * ${birdEnd}) / 4), ${u(
    -24,
  )}); }
  100% { transform: translate(${birdEnd}, 0); }
`;

const flapUp = keyframes`
  0%, 50% { opacity: 1; }
  50.01%, 100% { opacity: 0; }
`;

const flapDown = keyframes`
  0%, 50% { opacity: 0; }
  50.01%, 100% { opacity: 1; }
`;

const swing = keyframes`
  from { transform: rotate(-7deg); }
  to { transform: rotate(7deg); }
`;

const breeze = keyframes`
  0% { rotate: -0.7deg; }
  35% { rotate: 1deg; }
  60% { rotate: -0.3deg; }
  80% { rotate: 0.7deg; }
  100% { rotate: -0.7deg; }
`;

const SectionStyled = styled.div`
  --col: min(100vw, ${MobilePixels}px);
  position: relative;
  background: ${Colors.Sand} url("/About/background.svg") repeat-x center top /
    var(--col) auto;
  color: ${Colors.Black};
  /* The tree tops stick out above the section, but never to the sides */
  overflow-x: clip;

  &::before {
    content: "";
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    height: calc(var(--col) * ${50 / DesignWidth});
    background-color: ${Colors.Ground};
  }
`;

const Canopy = styled.div<{ $x: number; $y: number; $w: number; $h: number }>`
  position: absolute;
  top: 0;
  left: 50%;
  z-index: 1;
  width: max(100%, calc(var(--col) * ${(props) => props.$w / DesignWidth}));
  transform: translate(
    ${(props) => ((props.$x - DesignWidth / 2) / props.$w) * 100}%,
    ${(props) => (props.$y / props.$h) * 100}%
  );
  pointer-events: none;

  img {
    display: block;
    width: 100%;
    height: auto;
  }
`;

// falta desktop design
const Canvas = styled.div`
  position: relative;
  max-width: ${MobilePixels}px;
  margin: 0 auto;
  container-type: inline-size;
`;

const Content = styled.div`
  padding-top: ${u(484)};
  display: flex;
  flex-direction: column;
`;

const Decoration = styled.div<{
  $top: number;
  $left: number;
  $width: number;
}>`
  position: absolute;
  top: ${(props) => u(props.$top)};
  left: ${(props) => u(props.$left)};
  width: ${(props) => u(props.$width)};
  pointer-events: none;

  img {
    display: block;
    width: 100%;
    height: auto;
  }
`;

// without motion it stays still, wings up, top right corner
const Bird = styled(Decoration)`
  img + img {
    position: absolute;
    top: 0;
    left: 0;
    opacity: 0;
  }

  @media (prefers-reduced-motion: no-preference) {
    animation: ${fly} 12s linear infinite;

    img:first-child {
      animation: ${flapUp} 0.5s steps(1) infinite;
    }

    img + img {
      animation: ${flapDown} 0.5s steps(1) infinite;
    }
  }
`;

const Monkey = styled(Decoration)`
  transform-origin: 19% 3%;

  @media (prefers-reduced-motion: no-preference) {
    animation: ${swing} 2s ease-in-out infinite alternate;
  }
`;

const Block = styled.div`
  position: relative;
  display: flex;
  flex-direction: column;
`;

const Leaves = styled(Decoration)<{ $duration: number; $delay?: number }>`
  z-index: 3;

  @media (prefers-reduced-motion: no-preference) {
    animation: ${breeze} ${(props) => props.$duration}s ease-in-out
      ${(props) => -(props.$delay ?? 0)}s infinite;
  }
`;

const Title = styled.div<{ $left: number; $width: number }>`
  position: relative;
  z-index: 2;
  margin-left: ${(props) => u(props.$left)};
  width: ${(props) => u(props.$width)};

  img {
    display: block;
    width: 100%;
    height: auto;
  }
`;

const TitleText = styled(SectionTitle)<{ $x: string; $y: string }>`
  position: absolute;
  top: ${(props) => props.$y};
  left: ${(props) => props.$x};
  transform: translate(-50%, -50%);
  width: max-content;
  margin: 0;
  font-size: ${u(48)};
  font-weight: 800;
  line-height: 1.4;
  text-align: center;
  text-transform: uppercase;
`;

const TextBoard = styled.div<{
  $board: string;
  $left: number;
  $width: number;
  $minHeight: number;
  $padding: number[];
}>`
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-left: ${(props) => u(props.$left)};
  width: ${(props) => u(props.$width)};
  min-height: ${(props) => u(props.$minHeight)};
  /* top, right, bottom, left: keeps the text clear of the flowers */
  padding: ${(props) => props.$padding.map(u).join(" ")};
  background: url(${(props) => props.$board}) center / 100% 100% no-repeat;

  b {
    font-weight: 800;
  }
`;

const SignText = styled(Body)`
  margin: 0;
  /* Scales with the drawing, so the lines break as in the design */
  font-size: ${u(24)};
  font-weight: 500;
  line-height: 1.1;
  text-align: center;
  /* The line breaks are set by hand, to match the design */
  white-space: nowrap;
`;

const Footer = styled.div`
  position: relative;

  img {
    display: block;
    width: 100%;
    height: auto;
  }
`;

const Disc = styled.div`
  margin-left: ${u(234)};
  width: ${u(282)};
  margin-top: ${u(-25)};
  position: relative;
  z-index: 2;
`;

const Camp = styled.div`
  position: relative;
  z-index: 3;
  margin-left: ${u(-368)};
  width: ${u(1169)};
  margin-top: ${u(-136)};
  pointer-events: none;
`;

export default function About() {
  return (
    <div id="about">
      <SectionStyled className={montserrat.className}>
        <Canopy $x={-270} $y={0} $w={1350} $h={351}>
          <Image src="/About/copes_fons.svg" width={1350} height={351} alt="" />
        </Canopy>
        <Canopy $x={-397} $y={-139} $w={1565} $h={347}>
          <Image src="/About/copes.svg" width={1565} height={347} alt="" />
        </Canopy>
        <Canvas>
          <Decoration $top={150} $left={-68} $width={964}>
            <Image src="/About/lianes.svg" width={964} height={334} alt="" />
          </Decoration>
          <Monkey $top={416} $left={2} $width={146}>
            <Image src="/About/monkey.svg" width={146} height={197} alt="" />
          </Monkey>
          <Bird $top={302} $left={572} $width={88}>
            <Image src="/About/ocell.svg" width={88} height={72} alt="" />
            <Image src="/About/ocell_2.svg" width={88} height={72} alt="" />
          </Bird>

          <Content>
            <Block>
              <Title $left={234} $width={506}>
                <Image
                  src="/About/titol_hackathon.svg"
                  width={506}
                  height={288}
                  alt=""
                />
                <TitleText as="h2" $x="53.5%" $y="44%">
                  What is a<br />
                  hackathon?
                </TitleText>
              </Title>
              <TextBoard
                style={{ marginTop: `${u(-50)}` }}
                $board="/About/text_hackathon.svg"
                $left={67}
                $width={670}
                $minHeight={328}
                $padding={[60, 62, 56, 38]}
              >
                <SignText as="p">
                  The word hackathon is a combination of the
                  <br />
                  words &quot;<b>HACK</b>&quot;, standing for creative problem-
                  <br />
                  solving, and &quot;<b>MARATHON</b>&quot;. These are awesome
                  <br />
                  events full of creativity, technology, and
                  <br />
                  passionate tech-related students of different
                  <br />
                  skill ranges collaborating and creating. During a
                  <br />
                  certain period of time, attendees work in
                  <br />
                  <b>TEAMS</b> to develop apps, games, robots… literally
                  <br />
                  anything you want to <b>BUILD &amp; LEARN</b> about!
                </SignText>
              </TextBoard>
              <Leaves $duration={6} $top={-23} $left={254} $width={528}>
                <Image
                  src="/About/fulles_hackathon.svg"
                  width={528}
                  height={261}
                  alt=""
                />
              </Leaves>
              <Leaves
                $duration={5}
                $delay={2}
                $top={169}
                $left={86}
                $width={322}
                style={{ transform: "scale(1.2)", transformOrigin: "0% 35%" }}
              >
                <Image
                  src="/About/fulles_hackathon_esquerra.svg"
                  width={322}
                  height={310}
                  alt=""
                />
              </Leaves>
              {/* Vine on the right, growing down */}
              <Leaves
                $duration={5.5}
                $delay={4}
                $top={205}
                $left={496}
                $width={289}
                style={{ transform: "scale(1.2)", transformOrigin: "70% 10%" }}
              >
                <Image
                  src="/About/fulles_hackathon_dreta.svg"
                  width={289}
                  height={318}
                  alt=""
                />
              </Leaves>
            </Block>

            <Block style={{ marginTop: `${u(-45)}` }}>
              <Title $left={106} $width={571}>
                <Image
                  src="/About/titol_about.svg"
                  width={571}
                  height={255}
                  alt=""
                />
                <TitleText as="h2" $x="50%" $y="61%">
                  About HackUPC
                </TitleText>
              </Title>
              <TextBoard
                style={{ marginTop: `${u(-36)}` }}
                $board="/About/text_about.svg"
                $left={58}
                $width={664}
                $minHeight={237}
                $padding={[44, 74, 56, 38]}
              >
                <SignText as="p">
                  <b>HackUPC</b> is the first student <b>hackathon</b> in
                  <br />
                  Spain and the biggest one in Europe. Once a
                  <br />
                  year, we aim to provide participants of <b>all</b>
                  <br />
                  <b>experience levels</b> from <b>all around the world</b>
                  <br />
                  with a space where they can <b>improve and</b>
                  <br />
                  <b>learn new skills</b>, <b>meet amazing people</b>, and
                  <br />
                  have a <b>great experience</b>!
                </SignText>
              </TextBoard>
              {/* Flowers on the left */}
              <Leaves
                $duration={6.5}
                $delay={1}
                $top={90}
                $left={28}
                $width={757}
                style={{
                  clipPath: "inset(0 50% 0 0)",
                  transform: "scale(1.2)",
                  transformOrigin: "20% 0%",
                }}
              >
                <Image
                  src="/About/fulles_about.svg"
                  width={757}
                  height={446}
                  alt=""
                />
              </Leaves>
              <Leaves
                $duration={4.5}
                $delay={3}
                $top={90}
                $left={28}
                $width={757}
                style={{
                  clipPath: "inset(0 0 0 50%)",
                  transform: "scale(1.32)",
                  transformOrigin: "88% 27%",
                }}
              >
                <Image
                  src="/About/fulles_about.svg"
                  width={757}
                  height={446}
                  alt=""
                />
              </Leaves>
            </Block>
          </Content>

          <Footer>
            <Disc>
              <Image src="/About/disc.svg" width={282} height={314} alt="" />
            </Disc>
            <Camp>
              <Image src="/About/camp.svg" width={1169} height={268} alt="" />
            </Camp>
          </Footer>
        </Canvas>
      </SectionStyled>
    </div>
  );
}
