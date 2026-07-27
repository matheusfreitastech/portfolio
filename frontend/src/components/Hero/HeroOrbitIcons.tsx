// components/Hero/OrbitIcons.tsx
import {
  SiPython,
  SiReact,
  SiNodedotjs,
  SiLinux,
  SiAmazon,
} from "react-icons/si";
import { FaBrain, FaWifi, FaMicrochip } from "react-icons/fa6";
import type { IconType } from "react-icons";

type OrbitItem = {
  icon: IconType;
  label: string;
  angle: number; // graus, 0 = direita, sentido horário. -90 = topo
};

const orbitItems: OrbitItem[] = [
  { icon: SiPython, label: "Python", angle: -90 },
  { icon: FaBrain, label: "AI/ML", angle: -45 },
  { icon: SiReact, label: "React", angle: 0 },
  { icon: SiNodedotjs, label: "Node.js", angle: 45 },
  { icon: SiLinux, label: "Linux", angle: 90 },
  { icon: FaWifi, label: "IoT", angle: 135 },
  { icon: SiAmazon, label: "AWS", angle: 180 },
  { icon: FaMicrochip, label: "Eletrônica Embarcada", angle: -135 },
];

const RADIUS = 44; // % de distância do centro

function OrbitIcons() {
  return (
    <div className="relative size-96 mx-auto">
      {/* linha da órbita (só o círculo tracejado de fundo) */}
      <div className="absolute inset-8 rounded-full border border-dashed border-zinc-800" />

      {/* foto central */}
      <div
        className="
          absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
          size-40 rounded-full overflow-hidden
          border-2 border-purple-600
          shadow-[0_0_30px_-5px_theme(colors.purple.600)]
        "
      >
        <img
          src="/caminho/da/foto.png"
          alt="Matheus Freitas"
          className="w-full h-full object-cover"
        />
      </div>

      {/* ícones orbitando */}
      {orbitItems.map(({ icon: Icon, label, angle }) => {
        const rad = (angle * Math.PI) / 180;
        const top = 50 + RADIUS * Math.sin(rad);
        const left = 50 + RADIUS * Math.cos(rad);

        return (
          <div
            key={label}
            title={label}
            className="
              absolute -translate-x-1/2 -translate-y-1/2
              flex flex-col items-center gap-1.5
            "
            style={{ top: `${top}%`, left: `${left}%` }}
          >
            <div
              className="
                size-14 rounded-full
                bg-zinc-900 border border-zinc-800
                flex items-center justify-center
                text-zinc-300
                transition hover:border-purple-600 hover:text-purple-400
              "
            >
              <Icon className="size-6" />
            </div>
            <span className="text-xs text-zinc-500 whitespace-nowrap">
              {label}
            </span>
          </div>
        );
      })}
    </div>
  );
}

export default OrbitIcons;