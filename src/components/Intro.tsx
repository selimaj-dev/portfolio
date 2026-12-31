"use client";

import { useEffect, useRef, useState } from "react";

const DURATION = 1900;
const FADE_DURATION = 350;

export default function Intro() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const key = "signature-intro-played";

    try {
      if (sessionStorage.getItem(key)) return;
      sessionStorage.setItem(key, "true");
      setShow(true);
    } catch {
      // Skip the intro when session storage is unavailable.
    }
  }, []);

  return show ? <SignatureIntro /> : null;
}

function SignatureIntro() {
  const image = useRef<HTMLImageElement>(null);
  const [loaded, setLoaded] = useState(false);
  const [closing, setClosing] = useState(false);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    if (image.current?.complete && image.current.naturalWidth > 0) {
      setLoaded(true);
    }
  }, []);

  useEffect(() => {
    if (!loaded) return;

    const close = setTimeout(() => {
      setClosing(true);
    }, DURATION);

    const remove = setTimeout(() => {
      setFinished(true);
    }, DURATION + FADE_DURATION);

    return () => {
      clearTimeout(close);
      clearTimeout(remove);
    };
  }, [loaded]);

  if (finished) return null;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-100 flex items-center
        justify-center bg-background motion-reduce:hidden
        transition-opacity duration-350ms
        ${loaded ? "" : "invisible pointer-events-none"}
        ${closing ? "opacity-0 pointer-events-none" : "opacity-100"}`}
    >
      <img
        ref={image}
        src="/signature.svg"
        alt=""
        className={`w-48 select-none transition-transform
    duration-350ms ease-out origin-center
    ${loaded ? "animate-[intro-zoom_500ms_cubic-bezier(0.16,1,0.3,1)]" : ""}
    ${closing ? "scale-150" : "scale-100"}`}
        onLoad={() => setLoaded(true)}
        onError={() => setFinished(true)}
      />
    </div>
  );
}
