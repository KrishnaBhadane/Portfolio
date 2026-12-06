import { useState } from 'react'
import { ArrowUpRight } from 'lucide-react'

const CC_CSS = `
.cc-cards {
  display: flex;
  gap: 12px;
  width: 100%;
  height: 460px;
}

.cc-card {
  position: relative;
  flex: 0.65;
  min-width: 76px;
  border-radius: 22px;
  overflow: hidden;
  cursor: pointer;
  background: linear-gradient(155deg, #0b0f18 0%, #05070b 55%, #0c0a07 100%);
  box-shadow: 0 18px 48px rgba(0, 0, 0, 0.85);
  transition: flex 0.52s cubic-bezier(0.22, 1, 0.36, 1);
  contain: layout paint;
  transform: translateZ(0);
}

.cc-card::before {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: inherit;
  padding: 1px;
  background: linear-gradient(
    135deg,
    rgba(96, 178, 255, 0.24) 0%,
    rgba(255, 255, 255, 0.09) 50%,
    rgba(245, 176, 65, 0.24) 100%
  );
  -webkit-mask:
    linear-gradient(#fff 0 0) content-box,
    linear-gradient(#fff 0 0);
  -webkit-mask-composite: xor;
  mask-composite: exclude;
  pointer-events: none;
  z-index: 4;
}

.cc-active-rim {
  position: absolute;
  inset: 0;
  border-radius: inherit;
  padding: 1px;
  background: linear-gradient(
    130deg,
    rgba(96, 178, 255, 0.78) 0%,
    rgba(255, 255, 255, 0.25) 48%,
    rgba(251, 191, 36, 0.8) 100%
  );
  -webkit-mask:
    linear-gradient(#fff 0 0) content-box,
    linear-gradient(#fff 0 0);
  -webkit-mask-composite: xor;
  mask-composite: exclude;
  pointer-events: none;
  z-index: 5;
  opacity: 0;
  transition: opacity 0.32s ease;
}

.cc-card.active {
  flex: 2.85;
}

.cc-card.active .cc-active-rim {
  opacity: 1;
}

.cc-visual {
  position: absolute;
  top: 0;
  bottom: 0;
  left: 50%;
  width: 100%;
  min-width: 780px;
  transform: translate3d(-50%, 0, 0);
  opacity: 0.36;
  transition: opacity 0.35s ease;
  pointer-events: none;
}

.cc-card.active .cc-visual {
  opacity: 0.92;
}

.cc-visual img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: top center;
  display: block;
}

.cc-card::after {
  content: '';
  position: absolute;
  inset: 0;
  background:
    radial-gradient(ellipse at 50% 42%, rgba(0, 0, 0, 0.14) 0%, rgba(0, 0, 0, 0.62) 85%),
    linear-gradient(
      to top,
      rgba(0, 0, 0, 0.94) 0%,
      rgba(0, 0, 0, 0.58) 48%,
      rgba(0, 0, 0, 0.34) 76%,
      rgba(0, 0, 0, 0.54) 100%
    );
  pointer-events: none;
  z-index: 1;
}

.cc-content {
  position: relative;
  z-index: 2;
  height: 100%;
  padding: 24px;
  display: flex;
  flex-direction: column;
  color: #ffffff;
}

.cc-top {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  min-height: 18px;
}

.cc-year {
  font-size: 10.5px;
  letter-spacing: 0.18em;
  color: rgba(147, 197, 253, 0.85);
  text-transform: uppercase;
  opacity: 0;
  transition: opacity 0.25s ease 0.08s;
}

.cc-card.active .cc-year {
  opacity: 1;
}

.cc-meta {
  margin-top: auto;
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 16px;
}

.cc-text-wrap {
  min-width: 0;
  opacity: 0;
  transform: translate3d(0, 8px, 0);
  transition:
    opacity 0.26s ease 0.1s,
    transform 0.38s cubic-bezier(0.22, 1, 0.36, 1) 0.1s;
}

.cc-card.active .cc-text-wrap {
  opacity: 1;
  transform: translate3d(0, 0, 0);
}

.cc-subtitle {
  margin-top: 6px;
  font-size: 13px;
  line-height: 1.5;
  color: rgba(212, 212, 216, 0.84);
  max-width: 34ch;
}

.cc-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 12px;
}

.cc-tag {
  font-size: 10.5px;
  letter-spacing: 0.06em;
  padding: 3px 10px;
  border-radius: 9999px;
  border: 1px solid rgba(255, 255, 255, 0.12);
  background: rgba(255, 255, 255, 0.04);
  color: rgba(228, 228, 231, 0.9);
}

.cc-v-title {
  position: absolute;
  left: 50%;
  bottom: 24px;
  transform: translateX(-50%) rotate(180deg);
  writing-mode: vertical-rl;
  font-size: 12px;
  font-weight: 500;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: rgba(255, 255, 255, 0.8);
  transition: opacity 0.22s ease;
  z-index: 3;
  white-space: nowrap;
}

.cc-card.active .cc-v-title {
  opacity: 0;
  pointer-events: none;
}

.cc-mobile-hint {
  display: none;
}

.cc-cta {
  flex-shrink: 0;
  font-size: 11px;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: #ffffff;
  font-weight: 600;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  min-width: 48px;
  min-height: 48px;
  height: 48px;
  padding: 0 18px;
  border-radius: 9999px;
  border: 1px solid rgba(255, 255, 255, 0.2);
  background: rgba(12, 16, 24, 0.85);
  opacity: 0;
  transform: translate3d(0, 8px, 0);
  transition:
    opacity 0.26s ease 0.12s,
    transform 0.38s cubic-bezier(0.22, 1, 0.36, 1) 0.12s,
    border-color 0.2s ease;
}

.cc-cta:hover {
  border-color: rgba(251, 191, 36, 0.7);
}

.cc-card.active .cc-cta {
  opacity: 1;
  transform: translate3d(0, 0, 0);
}

@media (max-width: 960px) {
  .cc-cards {
    height: 420px;
    gap: 8px;
  }
  .cc-card {
    min-width: 58px;
  }
  .cc-content {
    padding: 18px;
  }
}

@media (max-width: 720px) {
  .cc-cards {
    flex-direction: column;
    height: 360px;
    gap: 8px;
  }
  .cc-card {
    flex: 0.72;
    min-width: 0;
    min-height: 54px;
    border-radius: 18px;
  }
  .cc-card.active {
    flex: 2.8;
  }
  .cc-visual {
    left: 0;
    top: 50%;
    bottom: auto;
    width: 100%;
    min-width: 0;
    height: 300px;
    transform: translate3d(0, -50%, 0);
  }
  .cc-content {
    padding: 16px;
  }
  .cc-v-title {
    writing-mode: horizontal-tb;
    transform: translateY(-50%);
    left: 18px;
    top: 50%;
    bottom: auto;
    letter-spacing: 0.16em;
    font-size: 12.5px;
  }
  .cc-mobile-hint {
    display: block;
    position: absolute;
    right: 16px;
    top: 50%;
    transform: translateY(-50%);
    z-index: 3;
    font-size: 9px;
    font-weight: 400;
    letter-spacing: 0.1em;
    text-transform: lowercase;
    color: rgba(255, 255, 255, 0.42);
    pointer-events: none;
    transition: opacity 0.2s ease;
  }
  .cc-card.active .cc-mobile-hint {
    opacity: 0;
    pointer-events: none;
  }
  .cc-meta {
    flex-direction: column;
    align-items: flex-start;
    gap: 10px;
  }
  .cc-tags {
    display: none;
  }
}

@media (prefers-reduced-motion: reduce) {
  .cc-card,
  .cc-visual,
  .cc-text-wrap,
  .cc-cta,
  .cc-v-title,
  .cc-mobile-hint {
    transition-duration: 0.08s !important;
  }
}
`

export default function CollapsingCards({ items = [], onViewItem, shouldLoadImages = true }) {
  const [activeId, setActiveId] = useState(() => items[0]?.id ?? null)

  return (
    <>
      <style>{CC_CSS}</style>
      <div className="cc-cards" role="list" aria-label="Featured projects">
        {items.map((item) => {
          const isActive = activeId === item.id
          return (
            <div
              key={item.id}
              role="listitem"
              tabIndex={0}
              aria-expanded={isActive}
              className={`cc-card ${isActive ? 'active' : ''}`}
              onMouseEnter={() => setActiveId(item.id)}
              onFocus={() => setActiveId(item.id)}
              onClick={() => setActiveId(item.id)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  setActiveId(item.id)
                }
              }}
            >
              {/* Active Blue-to-Gold Border Rim (compositor opacity only) */}
              <div className="cc-active-rim" aria-hidden="true" />

              {/* Atmospheric Dark Glass & Project Hero Artwork Layer */}
              <div
                className="cc-visual"
                style={{ background: item.backdrop }}
              >
                {item.image && shouldLoadImages ? (
                  <picture className="block h-full w-full">
                    {item.imageAvif ? (
                      <source srcSet={item.imageAvif} type="image/avif" />
                    ) : null}
                    <img
                      src={item.image}
                      alt={item.imageAlt || `${item.title} preview`}
                      width={item.imageWidth || 960}
                      height={item.imageHeight || 540}
                      loading="lazy"
                      fetchPriority="low"
                      decoding="async"
                    />
                  </picture>
                ) : (
                  <svg
                    viewBox="0 0 600 480"
                    preserveAspectRatio="xMidYMid slice"
                    className="h-full w-full opacity-75"
                  >
                    <path
                      d={item.orbitPath}
                      fill="none"
                      stroke={item.orbitStroke}
                      strokeWidth="1.4"
                    />
                    <circle
                      cx={item.flareX}
                      cy={item.flareY}
                      r="95"
                      fill={item.flareColor}
                      opacity="0.2"
                    />
                  </svg>
                )}
              </div>

              {/* Collapsed Vertical (Desktop) / Horizontal (Mobile) Wordmark */}
              <div className="cc-v-title" aria-hidden={isActive}>
                {item.wordmark}
              </div>

              {/* Mobile-only minimal click me text hint on Right Side */}
              <span className="cc-mobile-hint" aria-hidden={isActive}>
                click me
              </span>

              <div className="cc-content">
                <div className="cc-top">
                  <span className="cc-year">{item.year}</span>
                </div>

                <div className="cc-meta">
                  <div className="cc-text-wrap">
                    <h3 className="font-serif text-2xl font-semibold italic tracking-tight text-metallic sm:text-3xl">
                      {item.title}
                    </h3>
                    <p className="cc-subtitle">{item.subtitle}</p>
                    <div className="cc-tags">
                      {item.tags.slice(0, 3).map((tag) => (
                        <span key={tag} className="cc-tag">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <button
                    type="button"
                    aria-label={`View ${item.title} case study`}
                    className="cc-cta"
                    onClick={(e) => {
                      e.stopPropagation()
                      if (onViewItem) onViewItem(item)
                    }}
                  >
                    <span>View</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-amber-200" strokeWidth={2} />
                  </button>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </>
  )
}
