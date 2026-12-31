import { Icon, MinusLine, SnowflakeArm } from "./styles";

const ArmAngles = [0, 60, 120, 180, 240, 300];
const ArmPath = "M0-2.3V-16.6M-4.7-14.6 0-9.9 4.7-14.6";

// A snowflake that melts into a minus sign when open. The center of both is at 0,0
export default function ToggleIcon({ isOpen }: { isOpen: boolean }) {
  return (
    <Icon viewBox="-18 -18 36 36" aria-hidden>
      {ArmAngles.map((angle, index) => (
        <g key={angle} transform={`rotate(${angle})`}>
          <SnowflakeArm d={ArmPath} $isOpen={isOpen} $order={index} />
        </g>
      ))}
      <SnowflakeArm
        as="circle"
        r={2.3}
        $isOpen={isOpen}
        $order={ArmAngles.length}
      />
      <MinusLine d="M-9 0H9" $isOpen={isOpen} />
    </Icon>
  );
}
