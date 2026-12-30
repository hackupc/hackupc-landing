import { RoleName } from "@/app/data/interfaces";

export interface Position {
  x: number;
  y: number;
}

export interface RoleLook {
  color: string;
  frame: string;
  band: {
    src: string;
    width: number;
    height: number;
    // Only in the bands with a bee: where its antennas meet the head
    antennas?: { left: Position; right: Position };
  };
}

// How each role looks in this edition. The SVGs have their own colors, so they
// must be exported again from Figma if these change
export const roleLooks: Record<RoleName, RoleLook> = {
  Mentor: {
    color: "#4D641E",
    frame: "/HowToParticipate/frame_mentor.svg",
    band: {
      src: "/HowToParticipate/band_mentor_no_antennas.svg",
      width: 782,
      height: 162,
      antennas: { left: { x: 380.5, y: 50.4 }, right: { x: 400, y: 49.8 } },
    },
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
      src: "/HowToParticipate/band_partner_no_antennas.svg",
      width: 773,
      height: 153,
      antennas: { left: { x: 375.5, y: 47 }, right: { x: 395, y: 46.4 } },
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
