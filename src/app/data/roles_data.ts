import { Role } from "@/app/data/interfaces";

export const roles: Role[] = [
  {
    name: "Mentor",
    color: "#4D641E",
    description:
      "Help and motivate hackers with your knowledge! If you are passionate about helping, and you can no longer apply as a hacker, we invite you to live the hackathon experience from the other side: Apply as a mentor!",
    href: "https://my.hackupc.com/user/signup/mentor/",
    newTab: true,
    frame: "/HowToParticipate/frame_mentor.svg",
    band: { src: "/HowToParticipate/band_mentor.svg", width: 782, height: 162 },
  },
  {
    name: "Volunteer",
    color: "#2A8389",
    description:
      "Volunteers make HackUPC possible by assisting the hackers and preparing the event. By joining our team of volunteers, you will get to know how this incredible event works from the inside, meet amazing people and live a great experience!",
    href: "https://my.hackupc.com/user/signup/volunteer/",
    newTab: true,
    frame: "/HowToParticipate/frame_volunteer.svg",
    band: {
      src: "/HowToParticipate/band_volunteer.svg",
      width: 774,
      height: 126,
    },
  },
  {
    name: "Partner",
    color: "#89352A",
    description:
      "Gain visibility for your brand, introduce your products to future talents. Join us and be remembered as part of this hackathon by our participants!",
    href: "mailto:logistics@hackupc.com",
    newTab: false,
    frame: "/HowToParticipate/frame_partner.svg",
    band: {
      src: "/HowToParticipate/band_partner.svg",
      width: 773,
      height: 153,
    },
  },
  {
    name: "Sponsor",
    color: "#BEAB03",
    description:
      "Don't just put your brand on another wall. Take the chance to shape the tech scene of tomorrow by adding real value and making it possible for hackers to build something they're proud of.",
    href: "mailto:sponsor@hackupc.com",
    newTab: false,
    frame: "/HowToParticipate/frame_sponsor.svg",
    band: {
      src: "/HowToParticipate/band_sponsor.svg",
      width: 767,
      height: 119,
    },
  },
];
