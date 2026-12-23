import Image from "next/image";
import { Commits } from "@/components/Commits";
import { CopyEmail } from "@/components/CopyEmail";
import { Experience } from "@/components/Experience";
import { Glyph } from "@/components/Glyph";
import { CubeStack, IsoScene } from "@/components/Iso";
import { Journey } from "@/components/Journey";
import { Motion } from "@/components/Motion";
import { Nav } from "@/components/Nav";
import { Projects } from "@/components/Projects";
import { Skills } from "@/components/Skills";
import { Tiles } from "@/components/Tiles";
import { Arrow, Button, Corners, Marquee, Spark, TextLink, Words } from "@/components/ui";
import { CV_FR_PATH, CV_PATH, expertise, moreWork, nav, places, principles, profile, teamWork, techA, techB } from "@/lib/data";

const mailto = `mailto:${profile.email}?subject=${encodeURIComponent("New project")}`;

export default function Home() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Nav />
      <Motion />
      <main id="main">
        <section className="hero" id="home">
          <div className="hero-glow" aria-hidden="true" />
          <Corners />
          <h1 className="display" data-reveal>
            <span className="ln">Oussama</span>
            <span className="ln"><span className="px">Taright</span> builds</span>
            <span className="ln"><span className="star" aria-hidden="true">*</span>real products</span>
          </h1>
          <div className="hero-side">
            <p className="mono accent">/ Web. / Mobile. / Teaching.</p>
            <Words>I&apos;m a full-stack developer and instructor in Algiers. I design, build and ship web and mobile apps, and I teach others to do the same.</Words>
            <div className="row">
              <Button href={CV_PATH} download>Download CV</Button>
              <TextLink href="#projects">See my projects</TextLink>
            </div>
          </div>
        </section>

        <section className="bento" aria-label="About Oussama">
          <Tiles />
          <a className="portrait" href="#journey">
            <Image src="/oussama.webp" alt="Portrait of Oussama Taright" width={716} height={822} sizes="(max-width: 900px) 100vw, 40vw" preload />
            <span className="scan" aria-hidden="true">{Array.from({ length: 9 }, (_, i) => <i key={i} />)}</span>
            <span className="portrait-label"><svg width="10" height="12" viewBox="0 0 10 12" aria-hidden="true"><path fill="currentColor" d="M0 0l10 6-10 6z" /></svg> Meet Oussama</span>
          </a>
        </section>

        <section className="places wrap">
          <h2 className="mono dim">Where I teach,<br />build and compete</h2>
          <ul className="cells">{places.map((p) => <li key={p}>{p}</li>)}</ul>
        </section>

        <section className="wrap principles">
          <h2 className="display md" data-reveal><span className="ln">Code built for</span><span className="ln"><span className="px">real people</span></span></h2>
          <div className="ruler" aria-hidden="true" />
          <ol>
            {principles.map((p, i) => (
              <li key={p.title}>
                <span className="mono accent">.0{i + 1}.</span>
                <CubeStack variant={i} />
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </li>
            ))}
          </ol>
        </section>
        <Marquee items={techA} />

        <section id="expertise" className="expertise">
          <div className="aura gridbg">
            <h2 className="display lg center" data-reveal><span className="ln">My</span><span className="ln"><span className="px">Expertise</span></span></h2>
            <Words className="center">From the first database model to the store release, and the workshop that explains how it was done.</Words>
            <Spark />
            <Button href="#contact">Work with me</Button>
          </div>
          {expertise.map((e, i) => (
            <article className="xcard" key={e.title}>
              <div className="xcard-top">
                <div className="xcard-text">
                  <Corners />
                  <h3>{e.title}</h3>
                  <div>
                    <span className="chip">{e.tag}</span>
                    <p>{e.text}</p>
                    <TextLink href={e.link.href}><Arrow /> {e.link.label}</TextLink>
                  </div>
                </div>
                <div className="xcard-art"><IsoScene variant={i} /></div>
              </div>
              <dl className="xstats">
                {e.stats.map((s) => (
                  <div key={s.label}><dd><strong>{s.value}</strong><small>{s.unit}</small></dd><dt>{s.label}</dt></div>
                ))}
              </dl>
            </article>
          ))}
        </section>

        <section id="skills" className="skillsec">
          <h2 className="mono dim wrap">What I work with</h2>
          <Skills />
        </section>
        <Marquee items={techB} reverse />

        <section id="experience" className="paper">
          <Corners />
          <div className="paper-in">
            <div className="paper-head">
              <h2>Experience, building{" "}<br />and teaching</h2>
            </div>
            <Experience />
            <div className="edu">
              <div>
                <h3>Computer Science, USTHB</h3>
                <p>Bachelor&apos;s degree (Licence), third year, in Algiers. 2023 – 2029. I speak Arabic, French and English (B2).</p>
              </div>
              <div className="row">
                <Button href={CV_PATH} download>CV in English</Button>
                <TextLink href={CV_FR_PATH} download><span lang="fr">CV en français</span></TextLink>
              </div>
            </div>
            <Commits />
          </div>
        </section>

        <section id="projects">
          <div className="split wrap">
            <h2 className="display md" data-reveal><span className="ln">Selected</span><span className="ln"><span className="px">projects</span></span></h2>
            <div>
              <Button href={`${profile.github}?tab=repositories`}>All on GitHub</Button>
              <Words>Two hackathon awards, one app live on both stores, and open-source work you can read.</Words>
            </div>
          </div>
          <Projects />
        </section>

        <section id="journey"><h2 className="sr">My journey</h2><Journey /></section>

        <section className="more team wrap">
          <h2 className="display sm" data-reveal><span className="ln">Built with <span className="px">teams</span></span></h2>
          <ul>
            {teamWork.map((t) => (
              <li key={t.title}>
                <div className="more-img"><Glyph name={t.glyph} size={110} gap={0.14} /></div>
                <div className="more-body">
                  <span className="mono dim">{t.org}{t.year && `, ${t.year}`}</span>
                  <h3>{t.title}</h3>
                  <p>{t.text}</p>
                  <div>
                    <ul className="tags">{t.tags.map((x) => <li key={x}>{x}</li>)}</ul>
                    <span className="team-end">
                      <span className="mono dim">{t.note}</span>
                      {t.link && <TextLink href={t.link.href} className="cover"><Arrow /> {t.link.label}<span className="sr"> on {t.title}</span></TextLink>}
                    </span>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section className="more wrap">
          <h2 className="display sm" data-reveal><span className="ln">More things I&apos;ve made</span></h2>
          <ul>
            {moreWork.map((m) => (
              <li key={m.title}>
                <div className="more-img"><Image src={m.image} alt="" width={1600} height={900} sizes="(max-width: 900px) 100vw, 310px" /></div>
                <div className="more-body">
                  <span className="mono dim">{m.year}</span>
                  <h3>{m.title}</h3>
                  <p>{m.text}</p>
                  <div><ul className="tags">{m.tags.map((t) => <li key={t}>{t}</li>)}</ul><TextLink href={m.href} className="cover"><Arrow /> Open<span className="sr"> {m.title}</span></TextLink></div>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section id="contact" className="aura gridbg flip">
          <h2 className="display lg center" data-reveal><span className="ln">Let&apos;s <span className="star" aria-hidden="true">*</span>build</span><span className="ln"><span className="px">your idea</span></span></h2>
          <Words className="center">Have a product to build, a team to join or a class to teach? Tell me about it and I&apos;ll get back to you.</Words>
          <Spark />
          <div className="row"><Button href={mailto}>Email me</Button><CopyEmail /></div>
        </section>
      </main>

      <footer className="foot">
        <div className="foot-top">
          <div className="foot-left">
            <p className="foot-line">Full-stack web and mobile,<br />from Algiers.</p>
            <div>
              <p className="mono">Follow me</p>
              <ul className="social">
                <li><a href={profile.github} target="_blank" rel="noopener noreferrer">GitHub</a></li>
                <li><a href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
                <li><a href={profile.instagram} target="_blank" rel="noopener noreferrer">Instagram</a></li>
              </ul>
            </div>
          </div>
          <div className="foot-right">
            <nav aria-label="Footer">
              <ul>{nav.map((n, i) => <li key={n.href}><span className="mono" aria-hidden="true">.0{i + 1}.</span><a href={n.href}>{n.label}</a></li>)}
                <li><span className="mono" aria-hidden="true">.08.</span><a href={profile.firstPortfolio} target="_blank" rel="noopener noreferrer">My first portfolio</a></li></ul>
            </nav>
            <div className="help">
              <Image src="/oussama.webp" alt="" width={716} height={822} sizes="220px" />
              <div>
                <Corners />
                <span className="chip">Direct line</span>
                <p><span className="px">Need a hand</span> with your project?</p>
                <TextLink href={mailto}><Arrow /> Write to me</TextLink>
              </div>
            </div>
          </div>
        </div>
        <p className="mono dim">© 2026 Oussama Taright</p>
        <div className="foot-mark" aria-hidden="true"><Glyph name="mark" size={200} /><svg viewBox="0 0 402 100"><text x="-5" y="82" textLength="410" lengthAdjust="spacingAndGlyphs">Oussama</text></svg></div>
      </footer>
    </>
  );
}
