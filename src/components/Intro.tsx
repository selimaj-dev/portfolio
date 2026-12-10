"use client";

import { useEffect, useRef, useState } from "react";

const DURATION = 1900;
const FADE_DURATION = 350;

export default function Intro({ isOk }: { isOk: () => void }) {
    const [show, setShow] = useState(false);

    useEffect(() => {
        const key = "signature-intro-played";

        if (sessionStorage.getItem(key)) { isOk(); return; }

        sessionStorage.setItem(key, "true");
        setShow(true);
        isOk();
    }, []);

    return show ? <SignatureIntro /> : null;
}

function SignatureIntro() {
    const image = useRef<HTMLImageElement>(null);
    const [loaded, setLoaded] = useState(false);
    const [closing, setClosing] = useState(false);
    const [finished, setFinished] = useState(false);

    useEffect(() => {
        if (image.current?.complete) {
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
        ${closing ? "opacity-0 pointer-events-none" : "opacity-100"}`}
        >
            <img
                ref={image}
                src="/signature.svg"
                alt=""
                className={`w-48 select-none transition-transform
    duration-350ms ease-out origin-center
    ${closing ? "scale-150" : "scale-100"}`}
                onLoad={() => setLoaded(true)}
                onError={() => setFinished(true)}
            />
        </div>
    );
}