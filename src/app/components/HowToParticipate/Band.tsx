import type { RoleLook } from "./roleLooks";
import { Antenna, BandImage, BandWrapper } from "./styles";

// The antennas of the bee are separate images so that they can move on their own
export default function Band({ band }: { band: RoleLook["band"] }) {
  const { antennas, ...image } = band;

  return (
    <BandWrapper>
      {antennas && (
        <>
          <Antenna
            src="/HowToParticipate/antenna_left.webp"
            width={24}
            height={28}
            alt=""
            $joint={antennas.left}
            $base={{ x: 77.1, y: 94.3 }}
          />
          <Antenna
            src="/HowToParticipate/antenna_right.webp"
            width={24}
            height={34}
            alt=""
            $joint={antennas.right}
            $base={{ x: 25, y: 93.5 }}
            $mirrored
          />
        </>
      )}
      <BandImage {...image} alt="" />
    </BandWrapper>
  );
}
