import Link from "next/link";
import { Col, Container, Row } from "react-bootstrap";
import Marquee from "@/components/Marquee";
import { projects } from "@/data/portfolio";

const STAR = "50,0 61,34 100,38 69,60 79,100 50,76 21,100 31,60 0,38 39,34";

export default function Projects() {
  return (
    <section id="projects" className="section projects">
      <h2 className="visually-hidden">My work</h2>
      <Marquee text="my work" />
      <Container>
        <Row className="g-5 justify-content-center">
          {projects.map((p) => (
            <Col xs={6} md={4} key={p.title}>
              <Link
                href={`/projects/${p.slug}`}
                className="blob-card"
                aria-label={p.title}
              >
                <span className="blob-figure">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={p.image} alt="" className="blob-photo" />
                  <svg viewBox="0 0 100 100" className="blob-star" aria-hidden="true">
                    <polygon points={STAR} fill="currentColor" className="spin-star" />
                  </svg>
                </span>
                <span className="blob-caption">
                  <span className="blob-name">{p.title}</span>
                  <span className="blob-tags">{p.tags.join(" · ")}</span>
                </span>
              </Link>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
}
