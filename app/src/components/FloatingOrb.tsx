interface FloatingOrbProps {
  size?: number;
  gradient?: 'sunset' | 'skin' | 'privacy' | 'blush';
  top?: string;
  left?: string;
  right?: string;
  bottom?: string;
  opacity?: number;
  delay?: number;
  duration?: number;
}

const gradientMap = {
  sunset: 'linear-gradient(135deg, #C4674F, #D4956B)',
  skin: 'linear-gradient(180deg, #DCC8A5, #C4A56E)',
  privacy: 'linear-gradient(135deg, #8A9570, #C4A56E)',
  blush: 'linear-gradient(135deg, #D4956B, #E8C4A0)',
};

export default function FloatingOrb({
  size = 180,
  gradient = 'sunset',
  top,
  left,
  right,
  bottom,
  opacity = 0.1,
  delay = 0,
  duration = 4,
}: FloatingOrbProps) {
  return (
    <div
      className="absolute rounded-full pointer-events-none"
      style={{
        width: size,
        height: size,
        top,
        left,
        right,
        bottom,
        background: gradientMap[gradient],
        opacity,
        filter: 'blur(50px)',
        animation: `breathe ${duration}s ease-in-out ${delay}s infinite, float ${duration + 1}s ease-in-out ${delay}s infinite`,
      }}
    />
  );
}
