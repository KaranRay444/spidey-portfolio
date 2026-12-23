// Original web-slinger silhouette hanging upside down from a web line,
// red mask with white eyes, blue legs — drawn as simple bold shapes.
export default function SpideyFigure({ className = '' }) {
  return (
    <svg viewBox="0 0 400 560" className={className} role="img" aria-label="Web-slinger hanging upside down from a web">
      {/* web line */}
      <line x1="200" y1="0" x2="200" y2="150" stroke="rgba(226,232,240,0.9)" strokeWidth="3" />
      <line x1="200" y1="0" x2="120" y2="120" stroke="rgba(226,232,240,0.35)" strokeWidth="2" />
      <line x1="200" y1="0" x2="285" y2="120" stroke="rgba(226,232,240,0.35)" strokeWidth="2" />
      {/* legs hooked over the line (blue) */}
      <path d="M200 150 C150 130 118 160 128 205 L150 285 L182 278 L168 205 C164 182 180 168 200 172 Z" fill="#1d4ed8" />
      <path d="M200 150 C252 128 286 160 274 208 L248 288 L216 280 L234 206 C238 182 222 168 200 172 Z" fill="#1e40af" />
      {/* boots (red) */}
      <path d="M150 285 L182 278 L188 318 L146 326 Z" fill="#dc2626" />
      <path d="M248 288 L216 280 L212 320 L254 328 Z" fill="#b91c1c" />
      {/* torso hanging down (red with web pattern) */}
      <path d="M158 300 C150 370 162 420 200 438 C238 420 250 370 242 300 C220 286 180 286 158 300 Z" fill="#dc2626" />
      <path d="M162 330 Q200 348 238 330 M166 366 Q200 384 234 366 M176 402 Q200 416 224 402" stroke="rgba(0,0,0,0.45)" strokeWidth="3" fill="none" />
      <path d="M200 300 L200 436 M176 302 L186 428 M224 302 L214 428" stroke="rgba(0,0,0,0.35)" strokeWidth="3" />
      {/* spider emblem on chest */}
      <g transform="translate(200 356)" fill="#0b0f1a">
        <ellipse cx="0" cy="0" rx="9" ry="15" />
        <path d="M-6 -8 L-34 -26 M-8 0 L-40 -4 M-7 9 L-34 24 M-4 14 L-20 34 M6 -8 L34 -26 M8 0 L40 -4 M7 9 L34 24 M4 14 L20 34" stroke="#0b0f1a" strokeWidth="5" strokeLinecap="round" fill="none" />
      </g>
      {/* arms reaching down */}
      <path d="M160 312 C118 340 104 392 118 438 L146 430 C138 396 150 362 176 340 Z" fill="#dc2626" />
      <path d="M240 312 C282 340 296 392 282 438 L254 430 C262 396 250 362 224 340 Z" fill="#b91c1c" />
      <circle cx="130" cy="448" r="17" fill="#dc2626" />
      <circle cx="270" cy="448" r="17" fill="#b91c1c" />
      {/* web shots from hands */}
      <path d="M130 462 L60 540 M130 462 L96 548 M130 462 L140 550" stroke="rgba(226,232,240,0.8)" strokeWidth="2.5" />
      <path d="M270 462 L340 540 M270 462 L306 548 M270 462 L262 550" stroke="rgba(226,232,240,0.8)" strokeWidth="2.5" />
      {/* head upside down: red mask, big white eyes */}
      <ellipse cx="200" cy="478" rx="52" ry="60" fill="#dc2626" />
      <path d="M152 452 Q200 430 248 452 M150 486 Q200 464 250 486 M162 520 Q200 502 238 520" stroke="rgba(0,0,0,0.4)" strokeWidth="3" fill="none" />
      <path d="M200 420 L200 536 M170 428 L178 530 M230 428 L222 530" stroke="rgba(0,0,0,0.3)" strokeWidth="3" />
      <path d="M158 478 C162 452 190 444 196 466 C198 488 172 500 158 478 Z" fill="#fff" stroke="#0b0f1a" strokeWidth="6" />
      <path d="M242 478 C238 452 210 444 204 466 C202 488 228 500 242 478 Z" fill="#fff" stroke="#0b0f1a" strokeWidth="6" />
    </svg>
  );
}
