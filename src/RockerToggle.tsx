import type { CSSProperties } from "react";

/* ---------- the toggle ---------- */
type Props = {
  checked: boolean;
  onChange: (value: boolean) => void;
  /** scale factor, 1 = 110x200px */
  size?: number;
  /** accessible name (pass a translated string) */
  label?: string;
};

export default function RockerToggle({ checked, onChange, size = 1, label = "Dark mode" }: Props) {
  return (
    <>
      <style>{css}</style>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label}
        className={`rk ${checked ? "rk-on" : ""}`}
        style={{ "--s": size } as CSSProperties}
        onClick={() => onChange(!checked)}
      >
        <span className="rk-glow" />
        <span className="rk-body">
          <span className="rk-half rk-top">OFF</span>
          <span className="rk-half rk-bot">ON</span>
        </span>
        <span className="rk-track">
          {Array.from({ length: 14 }).map((_, i) => (
            <i key={i} style={{ transitionDelay: `${i * 18}ms` }} />
          ))}
        </span>
      </button>
    </>
  );
}

const css = `
.rk{
  --face:#c9c9cd; --lit:#dcdce0; --press:#a9a9ae; --txt:#8a8a90; --txt-on:#55555a;
  --shadow:0 18px 26px rgba(0,0,0,.28); --edge:inset 0 -3px 0 rgba(168,85,247,.45);
  --dot:#9a9aa0; --dot-on:#9a9aa0;
  position:relative; width:calc(110px*var(--s)); height:calc(200px*var(--s));
  perspective:700px; background:none; border:0; padding:0; cursor:pointer;
  -webkit-tap-highlight-color:transparent; outline-offset:6px;
}
.rk-on{
  --face:#0f0f11; --lit:#18181b; --press:#0a0a0b; --txt:#6b6b72; --txt-on:#fff;
  --shadow:0 0 46px 8px rgba(150,70,255,.55); --edge:inset 0 0 0 2px #a855f7;
  --dot:#444; --dot-on:#fff;
}
.rk-glow{position:absolute;inset:-20%;border-radius:50%;opacity:0;transition:opacity .5s;
  background:radial-gradient(closest-side,rgba(150,70,255,.35),transparent);}
.rk-on .rk-glow{opacity:1}

.rk-body{
  position:absolute; left:0; top:0; width:calc(78px*var(--s)); height:100%;
  border-radius:calc(39px*var(--s)); overflow:hidden; display:flex; flex-direction:column;
  background:var(--face); box-shadow:var(--shadow),var(--edge);
  transform-style:preserve-3d; transform:rotateX(14deg);
  transition:transform .5s cubic-bezier(.3,1.5,.5,1), background .4s, box-shadow .5s;
}
.rk-on .rk-body{transform:rotateX(-14deg)}

.rk-half{
  flex:1; display:flex; align-items:center; justify-content:center;
  font:600 calc(22px*var(--s))/1 system-ui,sans-serif; letter-spacing:.02em;
  color:var(--txt); transition:background .4s,color .4s;
}
.rk-top{background:var(--lit)}
.rk-bot{background:var(--press)}
.rk-on .rk-top{background:var(--press)}
.rk-on .rk-bot{background:var(--lit);color:var(--txt-on)}
.rk:not(.rk-on) .rk-top{color:var(--txt-on)}

.rk-track{
  position:absolute; right:calc(6px*var(--s)); top:calc(14px*var(--s)); bottom:calc(14px*var(--s));
  display:flex; flex-direction:column; justify-content:space-between; align-items:center;
}
.rk-track i{
  width:calc(5px*var(--s)); height:calc(5px*var(--s)); border-radius:50%;
  background:var(--dot); opacity:.35; transition:background .3s, opacity .3s;
}
.rk-on .rk-track i{background:var(--dot-on);opacity:1}
`;
