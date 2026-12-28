/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {useState} from 'react';
import {Heart, Maximize2} from 'lucide-react';
import {BackgroundMusic} from './components/BackgroundMusic';
import {PhotoLightbox} from './components/PhotoLightbox';

const PHOTO_URL = `${import.meta.env.BASE_URL}assets/aistudio/IMG_7511_e6c8a2ec.jpg`;
const PHOTO_ALT = 'Us smiling and hugging inside an elevator';

const MESSAGE_PARAGRAPHS = [
  'Hi bebe Janjan, I love you alwaysss.',
  'Thank you for always being there for me. I really appreciate everything you do for me. Consider this a little appreciation message from me to you. I want to thank you for all your efforts, your sweet messages, your presence, and all the little things you add to my life.',
  'You are the best blessing that came into my life this year, and I am so grateful to have you in my heart. I promise to cherish you forever. Heck, I would even cause incursions just to be with you. HAHAHAHA.',
  'You can always count on me to be by your side. No matter what happens, I will always choose you. I will always love you, and I want to spend the rest of my life making you the happiest girl in the world.',
];

const MESSAGE_CLOSING =
  'I love you, and thank you for bringing so much joy and laughter into my life.';

export default function App() {
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [imageError, setImageError] = useState(false);

  return (
    <div className="min-h-dvh flex flex-col bg-[#F5F5F3] text-[#181A1F]">
      <header className="w-full max-w-[1060px] mx-auto px-5 sm:px-8 lg:px-10 pt-5 pb-4 sm:pt-7 sm:pb-5 flex items-center justify-between gap-6 border-b border-[#E2E3E7]">
        <a
          href="#top"
          className="font-serif text-lg sm:text-[19px] font-medium tracking-[-0.01em] text-[#181A1F] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A3263E] rounded-sm"
        >
          For Janjan
        </a>

        <BackgroundMusic />
      </header>

      <main
        id="top"
        className="flex-1 w-full max-w-[1060px] mx-auto px-5 sm:px-8 lg:px-10 py-8 sm:py-12 lg:py-14 flex items-center"
      >
        <div className="w-full grid grid-cols-1 lg:grid-cols-[minmax(0,0.96fr)_minmax(0,1.04fr)] gap-8 sm:gap-10 lg:gap-14 xl:gap-16 items-start">
          {/* Mobile heading shown above photo so both the title and image appear immediately */}
          <div className="lg:hidden">
            <p className="text-[13px] text-[#5A606B]">
              An appreciation message
            </p>
            <h1 className="mt-2 font-serif text-[clamp(2rem,8vw,2.6rem)] font-medium leading-[1.12] tracking-[-0.02em] text-[#181A1F] text-balance">
              For bebe Janjan
            </h1>
          </div>

          {/* Photo Keepsake */}
          <figure className="w-full lg:sticky lg:top-10">
            <div className="bg-white p-2.5 sm:p-3 rounded-2xl border border-[#DFDFE3] shadow-[0_18px_46px_-28px_rgba(24,26,31,0.22)]">
              <button
                type="button"
                onClick={() => {
                  if (!imageError) setIsLightboxOpen(true);
                }}
                disabled={imageError}
                aria-label="Open full photograph"
                className="group relative block w-full aspect-[4/3] overflow-hidden rounded-[6px] bg-[#E8E9EC] text-left cursor-pointer disabled:cursor-default focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A3263E]"
              >
                {imageError ? (
                  <div className="w-full h-full flex flex-col items-center justify-center gap-3 px-6 text-center bg-[#E8E9EC] text-[#5A606B]">
                    <Heart className="w-7 h-7 text-[#A3263E]" aria-hidden="true" />
                    <span className="font-serif text-base text-[#181A1F]">
                      Us, together
                    </span>
                  </div>
                ) : (
                  <img
                    src={PHOTO_URL}
                    alt={PHOTO_ALT}
                    referrerPolicy="no-referrer"
                    onError={() => setImageError(true)}
                    className="w-full h-full object-cover object-center transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.02]"
                  />
                )}
              </button>

              <figcaption className="mt-3 px-1 pb-0.5 flex items-center justify-between gap-4 text-[13px] text-[#5A606B]">
                <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                  <span className="font-serif italic text-[14px] text-[#2F333B]">
                    Us, always
                  </span>
                  <span aria-hidden="true" className="text-[#B8BCC6]">
                    ·
                  </span>
                  <time
                    dateTime="2026-12-23T15:49"
                    className="text-[12.5px] text-[#5A606B] tabular-nums"
                  >
                    12/23/2026 3:49pm
                  </time>
                </div>
                {!imageError && (
                  <button
                    type="button"
                    onClick={() => setIsLightboxOpen(true)}
                    className="inline-flex items-center gap-1.5 min-h-[32px] text-[12.5px] font-medium text-[#5A606B] hover:text-[#181A1F] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A3263E] rounded-sm"
                  >
                    <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Expand</span>
                  </button>
                )}
              </figcaption>
            </div>
          </figure>

          {/* Verbatim Letter */}
          <article className="w-full max-w-[60ch]">
            <div className="hidden lg:block">
              <p className="text-[13.5px] text-[#5A606B]">
                An appreciation message
              </p>
              <h1 className="mt-2.5 font-serif text-[clamp(2.35rem,3.6vw,3rem)] font-medium leading-[1.1] tracking-[-0.02em] text-[#181A1F] text-balance">
                For bebe Janjan
              </h1>
            </div>

            <div className="hidden lg:block my-7 border-t border-[#DFDFE3]" />

            <div className="space-y-5 text-[16px] sm:text-[16.5px] leading-[1.78] text-[#23262E]">
              {MESSAGE_PARAGRAPHS.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
              <p className="pt-2 font-serif italic text-[19px] sm:text-[21px] leading-[1.55] text-[#181A1F]">
                {MESSAGE_CLOSING}
              </p>
            </div>
          </article>
        </div>
      </main>

      <footer className="w-full max-w-[1060px] mx-auto px-5 sm:px-8 lg:px-10 py-6 border-t border-[#E2E3E7]">
        <p className="text-[13px] text-[#5A606B]">
          Always yours
          <span aria-hidden="true" className="mx-2 text-[#B8BCC6]">
            ·
          </span>
          For bebe Janjan
        </p>
      </footer>

      <PhotoLightbox
        isOpen={isLightboxOpen}
        src={PHOTO_URL}
        alt={PHOTO_ALT}
        onClose={() => setIsLightboxOpen(false)}
      />
    </div>
  );
}
