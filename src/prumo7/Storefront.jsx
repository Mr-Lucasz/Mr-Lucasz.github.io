import { useEffect, useRef, useState } from "react";
import PropTypes from "prop-types";
import { CASES, COMPARISON, FILTERS, INSTAGRAM, LEAD_CASE, PRODUCTS, SERVICES, STEPS, whatsappLink } from "./content";
import lucasPhoto from "../assets/buff-tdc-stage.jpg";
import "./storefront.css";

const BASE = import.meta.env.BASE_URL;
const media = (file) => `${BASE}showcase/${file}`;
const external = { target: "_blank", rel: "noopener noreferrer" };
const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function Logo() {
  return (
    <span className="logo">
      <svg viewBox="20 20 200 160" width="44" height="35" aria-hidden="true">
        <polyline points="72,52 28,100 72,148" fill="none" stroke="currentColor" strokeWidth="18" />
        <polyline points="168,52 212,100 168,148" fill="none" stroke="currentColor" strokeWidth="18" />
        <line x1="120" y1="24" x2="120" y2="120" stroke="#D4AF37" strokeWidth="6" />
        <path d="M101 122H139L120 172Z" fill="#D4AF37" />
      </svg>
      <span>prumo<b>7</b></span>
    </span>
  );
}

function VideoDialog({ item, onClose }) {
  const ref = useRef(null);

  useEffect(() => {
    if (!ref.current.open) ref.current.showModal();
  }, []);

  return (
    <dialog
      ref={ref}
      className={item.wide ? "wide" : undefined}
      aria-label={`Vídeo: ${item.name}`}
      onClose={onClose}
      onClick={(event) => event.target === ref.current && ref.current.close()}
    >
      <div className="dialog-bar">
        <strong>{item.name}</strong>
        <button type="button" className="button quiet" onClick={() => ref.current.close()}>Fechar</button>
      </div>
      <video src={media(item.video)} controls autoPlay playsInline />
    </dialog>
  );
}

VideoDialog.propTypes = {
  item: PropTypes.shape({ name: PropTypes.string, video: PropTypes.string }).isRequired,
  onClose: PropTypes.func.isRequired,
};

function PlayIcon() {
  return <svg viewBox="0 0 24 24" width="26" height="26"><path d="M7 4l14 8-14 8z" fill="currentColor" /></svg>;
}

function Poster({ item, onPlay }) {
  return (
    <button type="button" className="case-poster" onClick={() => onPlay(item)} aria-label={`Assistir ao vídeo ${item.name}`}>
      <img src={media(item.poster)} alt="" width="540" height="960" loading="lazy" />
      <span className="play" aria-hidden="true"><PlayIcon /></span>
    </button>
  );
}

Poster.propTypes = { item: PropTypes.object.isRequired, onPlay: PropTypes.func.isRequired };

function LeadCase({ onPlay }) {
  return (
    <article className="lead-case">
      <div className="lead-case-top">
        <div>
          <h3>{LEAD_CASE.name}</h3>
          <p className="place">{LEAD_CASE.place}</p>
          <p className="summary">{LEAD_CASE.summary}</p>
          <div className="actions">
            <a className="button gold" href={whatsappLink(LEAD_CASE.name)} {...external}>Quero um sistema assim</a>
            <a className="button quiet" href={LEAD_CASE.site} {...external}>Visitar o site da Inovare</a>
          </div>
        </div>
        <div className="posters">
          {LEAD_CASE.videos.map((video) => (
            <figure key={video.video}>
              <Poster item={video} onPlay={onPlay} />
              <figcaption>{video.label}</figcaption>
            </figure>
          ))}
        </div>
      </div>
      <ul className="modules">
        {LEAD_CASE.modules.map((module) => (
          <li key={module.name}>
            <h4>{module.name}</h4>
            <p>{module.detail}</p>
          </li>
        ))}
      </ul>
      <p className="related">
        {LEAD_CASE.related.text} <a href={LEAD_CASE.related.site} {...external}>Conhecer o Laudiff</a>
      </p>
    </article>
  );
}

LeadCase.propTypes = { onPlay: PropTypes.func.isRequired };

function Case({ item, onPlay }) {
  return (
    <article className="case">
      <Poster item={item} onPlay={onPlay} />
      <div>
        <h3>{item.name}</h3>
        <p className="place">{item.place}</p>
        <p><strong>Antes:</strong> {item.problem}</p>
        <p><strong>Depois:</strong> {item.result}</p>
        <ul className="facts">{item.facts.map((fact) => <li key={fact}>{fact}</li>)}</ul>
        {item.site && <a href={item.site} {...external}>Visitar o site</a>}
      </div>
    </article>
  );
}

Case.propTypes = { item: PropTypes.object.isRequired, onPlay: PropTypes.func.isRequired };

function Product({ item, onPlay }) {
  return (
    <article className={item.featured ? "product featured" : "product"}>
      {item.video ? (
        <button type="button" className="cover" onClick={() => onPlay(item)} aria-label={`Assistir ao vídeo: ${item.name}`}>
          <img src={media(item.cover)} alt="" width="960" height="600" loading="lazy" />
          <span className="play" aria-hidden="true"><PlayIcon /></span>
        </button>
      ) : (
        <img src={media(item.cover)} alt={`Tela: ${item.name}`} width="960" height="600" loading="lazy" />
      )}
      <div className="product-body">
        <p className="status"><b>{item.status}</b> {item.audience}</p>
        <h3>{item.name}</h3>
        <p>{item.pitch}</p>
        {item.hint && <p className="hint">{item.hint}</p>}
        <div className="actions">
          {item.demo && <a className="button dark" href={item.demo} {...external}>Testar a demo</a>}
          {item.site && <a className={item.demo ? "button line" : "button dark"} href={item.site} {...external}>{item.siteLabel ?? "Visitar o site"}</a>}
          <a className="text-link" href={whatsappLink(item.name)} {...external}>Quero algo assim</a>
        </div>
      </div>
    </article>
  );
}

Product.propTypes = { item: PropTypes.object.isRequired, onPlay: PropTypes.func.isRequired };

const reais = (value) => value.toLocaleString("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 });

function Comparison() {
  const [monthly, setMonthly] = useState(300);

  return (
    <section id="comparar" className="compare">
      <div className="wrap">
        <h2>Em vez de alugar um sistema, tenha um feito para você</h2>
        <p className="lead">Sistema por assinatura está na moda, mas a mensalidade não acaba. Sob medida também pode caber no seu bolso: comece pelo essencial e aumente quando precisar.</p>
        <div className="sum">
          <label htmlFor="mensalidade">Quanto você paga por mês em sistemas? <output htmlFor="mensalidade">{reais(monthly)}</output></label>
          <input
            id="mensalidade"
            type="range"
            min="50"
            max="2000"
            step="50"
            value={monthly}
            style={{ "--p": `${((monthly - 50) / 1950) * 100}%` }}
            onChange={(event) => setMonthly(Number(event.target.value))}
          />
          <dl>
            {[1, 3, 5].map((years) => (
              <div key={years}>
                <dt>Em {years} {years === 1 ? "ano" : "anos"}</dt>
                <dd>{reais(monthly * 12 * years)}</dd>
              </div>
            ))}
          </dl>
          <p>Conta só com a sua mensalidade de hoje, sem reajuste.</p>
        </div>
        <table>
          <thead><tr><th scope="col"><span className="hidden">Assunto</span></th><th scope="col">Por assinatura</th><th scope="col">Sob medida, com a Prumo7</th></tr></thead>
          <tbody>
            {COMPARISON.map((row) => (
              <tr key={row.topic}>
                <th scope="row">{row.topic}</th>
                <td data-label="Por assinatura">{row.subscription}</td>
                <td data-label="Sob medida">{row.custom}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <a className="button dark" href={whatsappLink("Trocar a assinatura por um sistema sob medida")} {...external}>Quero trocar minha assinatura</a>
      </div>
    </section>
  );
}

export function Storefront() {
  const [filter, setFilter] = useState("all");
  const [playing, setPlaying] = useState(null);
  const [still] = useState(prefersReducedMotion);
  const products = PRODUCTS.filter((item) => filter === "all" || item.category === filter);

  return (
    <>
      <a className="skip" href="#conteudo">Pular para o conteúdo</a>
      <header className="top">
        <div className="wrap">
          <a href="#inicio" aria-label="Prumo7, início"><Logo /></a>
          <nav aria-label="Principal">
            <a href="#cases">Cases</a>
            <a href="#produtos">Demos</a>
            <a href="#servicos">Serviços</a>
            <a href="#comparar">Comparar</a>
            <a href="#quem-faz">Quem faz</a>
          </nav>
          <a className="button gold" href={whatsappLink()} {...external}>Pedir orçamento</a>
        </div>
      </header>

      <main id="conteudo">
        <section id="inicio" className="hero">
          <div className="wrap">
            <div>
              <h1>Software sob medida, <em>testado antes de entregar.</em></h1>
              <p className="lead">
                Sites, aplicativos e sistemas para empresas. Abra as demos, use à vontade
                e chame quando encontrar algo parecido com o que você precisa.
              </p>
              <div className="actions">
                <a className="button gold" href={whatsappLink()} {...external}>Orçamento grátis no WhatsApp</a>
                <a className="button quiet" href="#produtos">Testar as demos</a>
              </div>
            </div>
            <video
              src={media("showreel.mp4")}
              poster={media("showreel-poster.jpg")}
              width="1280"
              height="800"
              autoPlay={!still}
              controls={still}
              muted
              loop
              playsInline
              aria-label="Vídeo curto, sem som, com telas dos produtos da Prumo7"
            />
          </div>
        </section>

        <section id="cases" className="cases">
          <div className="wrap">
            <h2>Uma empresa inteira <em>no mesmo sistema</em></h2>
            <LeadCase onPlay={setPlaying} />
            <div className="case-list">
              {CASES.map((item) => <Case key={item.id} item={item} onPlay={setPlaying} />)}
            </div>
          </div>
        </section>

        <section id="produtos" className="products">
          <div className="wrap">
            <h2>Abra, clique e teste</h2>
            <p className="lead">Produtos próprios, projetos e protótipos. As demonstrações usam dados fictícios.</p>
            <div className="filters" role="group" aria-label="Filtrar por área">
              {FILTERS.map(({ id, label }) => (
                <button key={id} type="button" aria-pressed={filter === id} onClick={() => setFilter(id)}>{label}</button>
              ))}
            </div>
            <div className="product-grid">
              {products.map((item) => <Product key={item.id} item={item} onPlay={setPlaying} />)}
            </div>
          </div>
        </section>

        <section id="servicos" className="services">
          <div className="wrap">
            <h2>O que a Prumo7 faz</h2>
            <ul>
              {SERVICES.map((service) => (
                <li key={service.name}>
                  <h3>{service.name}</h3>
                  <p>{service.detail}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <Comparison />

        <section className="process">
          <div className="wrap">
            <h2>Como o projeto anda</h2>
            <ol>
              {STEPS.map((step) => (
                <li key={step.name}>
                  <h3>{step.name}</h3>
                  <p>{step.detail}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="quem-faz" className="maker">
          <div className="wrap">
            <img src={lucasPhoto} alt="Lucas Rodrigues palestrando no TDC Floripa" loading="lazy" />
            <div>
              <h2>Quem faz</h2>
              <p>
                Sou Lucas Rodrigues, de Parauapebas, engenheiro de software formado pela UDESC, com mais de
                5 anos em qualidade de software. Passei esse tempo encontrando o que quebra
                nos sistemas dos outros. Na Prumo7, uso isso para entregar o seu funcionando.
              </p>
              <p>Também palestro sobre testes e inteligência artificial, como nesta foto, no TDC Floripa 2026.</p>
              <a className="button dark" href={`${BASE}lucas/`}>Ver meu currículo em modo jogo</a>
            </div>
          </div>
        </section>

        <section id="contato" className="closing">
          <div className="wrap">
            <h2>Seu negócio também cabe <em>num sistema assim.</em></h2>
            <p className="lead">Conte o que hoje dá trabalho. O orçamento é grátis.</p>
            <a className="button gold" href={whatsappLink()} {...external}>Chamar no WhatsApp</a>
          </div>
        </section>
      </main>

      <footer>
        <div className="wrap">
          <Logo />
          <p>De Parauapebas (PA). Atende de Santa Catarina para todo o Brasil.</p>
          <a href={INSTAGRAM} {...external}>@prumo7.software</a>
        </div>
      </footer>

      {playing && <VideoDialog item={playing} onClose={() => setPlaying(null)} />}
    </>
  );
}
