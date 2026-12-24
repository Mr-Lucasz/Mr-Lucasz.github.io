import {
  AbsoluteFill, Composition, Easing, Img, Sequence, Still, continueRender, delayRender, interpolate,
  registerRoot, spring, staticFile, useCurrentFrame, useVideoConfig,
} from "remotion";
import { DEMOS } from "./demos";

// Ordem e legendas do vídeo de abertura. As capas vêm de ../public/showcase.
const SCENES = [
  { file: "inovare-site.webp", name: "Inovare Vistorias", line: "Site, agenda, financeiro e portais" },
  { file: "alpendre.webp", name: "Alpendre", line: "A locação inteira em uma linha do tempo" },
  { file: "ciranda.webp", name: "Ciranda", line: "Alerta em tempo real para creches" },
  { file: "leadflow.webp", name: "LeadFlow", line: "Contatos do WhatsApp, sem planilha" },
  { file: "aurea.webp", name: "Áurea Moda", line: "Loja, vendedora e gestor juntos" },
  { file: "faixa-cheia.webp", name: "Faixa Cheia", line: "Cursos, provas e conquistas" },
  { file: "laudiff.webp", name: "Laudiff", line: "Vistoria que mostra o que mudou" },
];
const SCENE = 75;
const OVERLAP = 12;
const STEP = SCENE - OVERLAP;
const PETROL = "#0b2f36";
const GOLD = "#d4af37";
const PAPER = "#f2efe8";
const FONT = "Sora, system-ui, sans-serif";

const fontHandle = delayRender("Carregando a fonte Sora");
const link = document.createElement("link");
link.rel = "stylesheet";
link.href = "https://fonts.googleapis.com/css2?family=Sora:wght@400;700&display=block";
link.onload = () =>
  Promise.all([document.fonts.load("400 32px Sora"), document.fonts.load("700 50px Sora")])
    .then(() => continueRender(fontHandle));
document.head.appendChild(link);

function Scene({ file, name, line }) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame, fps, config: { damping: 200 }, durationInFrames: 20 });
  const text = spring({ frame: frame - 8, fps, config: { damping: 200 }, durationInFrames: 18 });
  const zoom = interpolate(frame, [0, SCENE], [1, 1.05]);

  return (
    <AbsoluteFill style={{ transform: `translateX(${enter > 0.99 ? 0 : (1 - enter) * 100}%)`, background: PETROL }}>
      <div style={{ position: "absolute", inset: "0 0 130px 0", overflow: "hidden" }}>
        <Img src={staticFile(file)} style={{ width: "100%", transform: `scale(${zoom})`, transformOrigin: "50% 30%" }} />
      </div>
      <div
        style={{
          position: "absolute", left: 0, right: 0, bottom: 0, height: 130, padding: "0 44px",
          display: "flex", alignItems: "center", justifyContent: "space-between",
          background: PETROL, borderTop: `6px solid ${GOLD}`, fontFamily: FONT, color: PAPER,
        }}
      >
        <span style={{ fontSize: 46, fontWeight: 700, letterSpacing: "-0.03em", opacity: text, transform: `translateY(${(1 - text) * 24}px)` }}>{name}</span>
        <span style={{ fontSize: 30, color: "#b9d3d7", opacity: text }}>{line}</span>
      </div>
    </AbsoluteFill>
  );
}

// A última cena abre o vídeo já assentada, para o loop não dar salto.
function Showreel() {
  return (
    <AbsoluteFill style={{ background: PETROL }}>
      <Sequence from={-STEP} durationInFrames={SCENE}><Scene {...SCENES[SCENES.length - 1]} /></Sequence>
      {SCENES.map((scene, i) => (
        <Sequence key={scene.file} from={i * STEP} durationInFrames={SCENE}><Scene {...scene} /></Sequence>
      ))}
    </AbsoluteFill>
  );
}

// Vídeo curto de cada produto: as telas entram uma sobre a outra e a página rola.
const DEMO_SCENE = 100;
const DEMO_STEP = DEMO_SCENE - OVERLAP;
const DEMO_END = 60;
const demoLength = (id) => DEMOS[id].steps.length * DEMO_STEP + DEMO_END;

function DemoStep({ file, line, from = 0, to = from, phone }) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame, fps, config: { damping: 200 }, durationInFrames: 20 });
  const text = spring({ frame: frame - 10, fps, config: { damping: 200 }, durationInFrames: 18 });
  const top = interpolate(frame, [24, DEMO_SCENE - 14], [from, to], {
    easing: Easing.inOut(Easing.cubic), extrapolateLeft: "clamp", extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ transform: `translateX(${enter > 0.99 ? 0 : (1 - enter) * 100}%)`, background: PETROL }}>
      <div style={{ position: "absolute", inset: "0 0 100px 0", overflow: "hidden" }}>
        {phone ? (
          <Img src={staticFile(file)} style={{ position: "absolute", left: 480, top: 28, height: 692, borderRadius: 28 }} />
        ) : (
          <Img src={staticFile(file)} style={{ width: "100%", transform: `translateY(${-top}px)` }} />
        )}
      </div>
      <div
        style={{
          position: "absolute", left: 0, right: 0, bottom: 0, height: 100, padding: "0 44px",
          display: "flex", alignItems: "center", background: PETROL, borderTop: `5px solid ${GOLD}`,
          fontFamily: FONT, fontSize: 36, fontWeight: 700, letterSpacing: "-0.02em", color: PAPER,
        }}
      >
        <span style={{ opacity: text, transform: `translateY(${(1 - text) * 20}px)` }}>{line}</span>
      </div>
    </AbsoluteFill>
  );
}

function Demo({ id }) {
  const { name, steps, phone } = DEMOS[id];
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const start = steps.length * DEMO_STEP;
  const end = spring({ frame: frame - start, fps, config: { damping: 200 }, durationInFrames: 20 });
  return (
    <AbsoluteFill style={{ background: PETROL }}>
      {steps.map((step, i) => (
        <Sequence key={step.line} from={i * DEMO_STEP - (i ? 0 : 20)} durationInFrames={DEMO_SCENE + (i ? 0 : 20)}>
          <DemoStep {...step} phone={phone} />
        </Sequence>
      ))}
      <AbsoluteFill
        style={{
          transform: `translateX(${(1 - end) * 100}%)`, background: PETROL, color: PAPER, fontFamily: FONT,
          padding: 90, justifyContent: "center", fontWeight: 700, letterSpacing: "-0.03em",
        }}
      >
        <div style={{ fontSize: 88 }}>{name}</div>
        <div style={{ fontSize: 40, marginTop: 18, color: GOLD }}>Feito pela prumo7</div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
}

// Imagem que aparece ao compartilhar o link no WhatsApp e nas redes.
function SocialCard() {
  return (
    <AbsoluteFill style={{ background: PETROL, color: PAPER, fontFamily: FONT, padding: 80, justifyContent: "space-between" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 20, fontSize: 58, fontWeight: 700, letterSpacing: "-0.03em" }}>
        <svg viewBox="20 20 200 160" width="110" height="88">
          <polyline points="72,52 28,100 72,148" fill="none" stroke={PAPER} strokeWidth="18" />
          <polyline points="168,52 212,100 168,148" fill="none" stroke={PAPER} strokeWidth="18" />
          <line x1="120" y1="24" x2="120" y2="120" stroke={GOLD} strokeWidth="6" />
          <path d="M101 122H139L120 172Z" fill={GOLD} />
        </svg>
        <span>prumo<span style={{ color: GOLD }}>7</span></span>
      </div>
      <div style={{ fontSize: 82, fontWeight: 700, lineHeight: 1.12, letterSpacing: "-0.035em" }}>
        Software sob medida, <span style={{ color: GOLD }}>testado antes de entregar.</span>
      </div>
      <div style={{ fontSize: 34, color: "#b9d3d7" }}>Sites, aplicativos e sistemas. Orçamento grátis.</div>
    </AbsoluteFill>
  );
}

registerRoot(() => (
  <>
    <Composition id="Showreel" component={Showreel} durationInFrames={SCENES.length * STEP} fps={30} width={1280} height={800} />
    {Object.keys(DEMOS).map((id) => (
      <Composition
        key={id} id={`demo-${id}`} component={Demo} defaultProps={{ id }}
        durationInFrames={demoLength(id)} fps={30} width={1280} height={800}
      />
    ))}
    <Still id="Social" component={SocialCard} width={1200} height={630} />
  </>
));
