import { useEffect, useRef, useState } from 'react';
import PropTypes from 'prop-types';

function Hero({ videoUrl }) {
  const videoRef = useRef(null);
  const [isMuted, setIsMuted] = useState(true);

  const toggleSound = () => {
    const video = videoRef.current;
    if (!video) return;

    if (video.muted) {
      video.muted = false;
      video.volume = 1;
      setIsMuted(false);
    } else {
      video.muted = true;
      setIsMuted(true);
    }

    video.play().catch((error) => {
      if (error.name !== 'AbortError') {
        console.error('Não foi possível iniciar o vídeo do ConverteAí.', error);
      }
    });
  };

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return undefined;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        video.play().catch((error) => {
          if (error.name !== 'AbortError') {
            console.error('Não foi possível iniciar o vídeo do ConverteAí.', error);
          }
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
            muted={isMuted}
            loop
            playsInline
            preload="auto"
          >
            <source src={videoUrl} type="video/mp4" />
            Seu navegador não consegue reproduzir este vídeo.
          </video>
        ) : (
          <div className="hero-video-placeholder" aria-hidden="true" />
        )}
      </div>
      <button
        type="button"
        className="hero-sound-toggle"
        onClick={toggleSound}
        aria-label={isMuted ? 'Ativar som do vídeo' : 'Silenciar vídeo'}
        aria-pressed={!isMuted}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M4 10v4h4l5 4V6l-5 4H4z" />
          {isMuted ? (
            <path d="m17 9 5 6m0-6-5 6" />
          ) : (
            <>
              <path d="M16 9a5 5 0 0 1 0 6" />
              <path d="M18.5 6.5a9 9 0 0 1 0 11" />
            </>
          )}
        </svg>
      </button>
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
