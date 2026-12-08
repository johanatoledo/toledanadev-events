
import { useId } from "react";

const sealShape =
  "M120 19 C135 12 142 24 153 22 C171 20 170 35 182 42 C195 48 192 63 200 76 C209 88 201 99 204 113 C206 129 191 132 187 146 C183 160 170 157 157 169 C144 182 130 172 116 180 C102 187 93 172 79 174 C63 176 62 159 48 154 C32 150 39 134 29 122 C18 109 29 99 24 85 C19 69 34 63 38 49 C42 35 57 37 69 26 C82 14 93 25 104 18Z";

export default function WaxSeal({
  initials,
  className = "",
}) {
  const gradientId = useId();

  return (
    <svg viewBox="0 0 240 200" className={className} aria-hidden="true">
      <defs>
        <radialGradient id={gradientId} cx="35%" cy="25%" r="90%">
          <stop offset="0%" stopColor="#E8C889" />
          <stop offset="48%" stopColor="#BA9558" />
          <stop offset="100%" stopColor="#806037" />
        </radialGradient>
      </defs>

      <path d={sealShape} fill="#806037" opacity=".25" transform="translate(3 5)" />

      <path d={sealShape} fill={`url(#${gradientId})`} />

      <circle cx="116" cy="98" r="63" stroke="#856338" strokeWidth="4" fill="none" />

      <circle cx="115" cy="96" r="59" stroke="#F4D99F" strokeWidth="1.5" fill="none" />

      <text x="116" y="111" textAnchor="middle" fontFamily="Georgia, serif" fontStyle="italic" fontSize="36" fill="#72512C">
        {initials}
      </text>

      <g stroke="#826037" fill="none" strokeWidth="1.3">
        <path d="M78 135 Q116 152 153 135 M78 63 Q116 46 153 63" />
      </g>
    </svg>
  );
}
