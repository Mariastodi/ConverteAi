import { useEffect, useRef } from 'react';
import PropTypes from 'prop-types';

function Hero({ videoUrl }) {
  const videoRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return undefined;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        video.play().catch((error) => {
          console.error('Não foi possível iniciar o vídeo do ConverteAí.', error);
        });
      } else {
        video.pause();
      }
    }, { threshold: 0.25 });

    observer.observe(video);
    return () => {
      observer.disconnect();
      video.pause();
    };
  }, []);

  return (
    <section className="hero">
      <div className="hero-media">
        {videoUrl ? (
          <video
            ref={videoRef}
            className="hero-video-frame"
            aria-label="Vídeo de apresentação do ConverteAí"
            autoPlay
            muted
            loop
            playsInline
            controls
            preload="metadata"
          >
            <source src={videoUrl} type="video/mp4" />
            Seu navegador não consegue reproduzir este vídeo.
          </video>
        ) : (
          <div className="hero-video-placeholder" aria-hidden="true" />
        )}
      </div>
      <div className="hero-container">
        <div className="hero-copy">
          <span className="hero-kicker">ConverteAí · cuidado em movimento</span>
          <h1>
            Quando a gente se une, o cuidado chega mais longe.
          </h1>
          <p>
            O ConverteAí conecta pessoas, ideias e iniciativas para transformar vontade de ajudar em presença e apoio na comunidade.
          </p>
          <div className="hero-cta">
            <a href="#participe" className="btn btn-primary">
              Quero fazer parte
            </a>
            <a href="#sobre" className="btn btn-ghost">
              Conhecer o projeto
            </a>
          </div>
        </div>
        <div className="hero-scroll" aria-hidden="true">
          Role para conhecer
        </div>
      </div>
    </section>
  );
}

Hero.propTypes = {
  videoUrl: PropTypes.string,
};

export default Hero;
