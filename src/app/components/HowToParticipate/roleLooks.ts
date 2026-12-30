import { RoleName } from "@/app/data/interfaces";

interface RoleLook {
  color: string;
  frame: string;
  band: {
    src: string;
    width: number;
    height: number;
  };
}

// How each role looks in this edition. The SVGs have their own colors, so they
// must be exported again from Figma if these change
export const roleLooks: Record<RoleName, RoleLook> = {
  Mentor: {
    color: "#4D641E",
    frame: "/HowToParticipate/frame_mentor.svg",
    band: { src: "/HowToParticipate/band_mentor.svg", width: 782, height: 162 },
  },
  Volunteer: {
    color: "#2A8389",
    frame: "/HowToParticipate/frame_volunteer.svg",
    band: {
      src: "/HowToParticipate/band_volunteer.svg",
      width: 774,
      height: 126,
    },
  },
  Partner: {
    color: "#89352A",
    frame: "/HowToParticipate/frame_partner.svg",
    band: {
      src: "/HowToParticipate/band_partner.svg",
      width: 773,
      height: 153,
    },
  },
  Sponsor: {
    color: "#BEAB03",
    frame: "/HowToParticipate/frame_sponsor.svg",
    band: {
      src: "/HowToParticipate/band_sponsor.svg",
      width: 767,
      height: 119,
    },
  },
};
