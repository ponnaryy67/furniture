const css = `
@keyframes galleryFadeIn {
  from {
    opacity: 0;
    transform: translateY(12px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes photoSwap {
  from {
    opacity: 0;
    transform: scale(0.96);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}

.gallery {
  display: flex;
  flex-direction: column;
  min-width: 0;
  width: 100%;
  max-width: 580px;
  justify-self: center;
  animation: galleryFadeIn 0.5s cubic-bezier(0.22, 1, 0.36, 1) both;
}

.gallery-main {
  aspect-ratio: 4/3;
  background: #f5f1e6;
  border-radius: 24px;
  overflow: hidden;
  box-shadow: 0 10px 24px rgba(47, 42, 37, 0.06);
}

.gallery-main img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: contain;
  mix-blend-mode: multiply;
  padding: 18px;
  box-sizing: border-box;
  animation: photoSwap 0.38s cubic-bezier(0.22, 1, 0.36, 1) both;
  transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1);
}

.gallery-main:hover img {
  transform: scale(1.04);
}

@media (prefers-reduced-motion: reduce) {
  .gallery,
  .gallery-main img {
    opacity: 1;
    animation: none;
    transition: none;
    transform: none;
  }
}
`;

export default function ProductGallery({ image, name, images }) {
  const mainPhoto = images?.[0] ?? image;

  return (
    <div className="gallery">
      <style>{css}</style>

      <div className="gallery-main">
        <img key={mainPhoto} src={mainPhoto} alt={name} />
      </div>
    </div>
  );
}



