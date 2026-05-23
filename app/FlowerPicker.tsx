"use client";

import {
  useActionState,
  useState,
  useEffect,
  useRef,
  useCallback,
} from "react";
import { useFormStatus } from "react-dom";
import { sendFlowers, type SendState } from "./actions";

type Flower = {
  path: string;
  name: string;
};

const initialState: SendState = {};

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className="w-full border-4 border-black bg-[#F5C518] text-black px-6 py-3 text-lg font-bold uppercase shadow-[4px_4px_0px_#000] transition-all hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_#000] disabled:opacity-60 disabled:cursor-not-allowed"
    >
      {pending ? (
        <span className="inline-flex items-center gap-1.5">
          <span className="inline-block w-2 h-2 bg-black rounded-full animate-pulse-dot" />
          <span
            className="inline-block w-2 h-2 bg-black rounded-full animate-pulse-dot"
            style={{ animationDelay: "0.2s" }}
          />
          <span
            className="inline-block w-2 h-2 bg-black rounded-full animate-pulse-dot"
            style={{ animationDelay: "0.4s" }}
          />
        </span>
      ) : (
        "send flowers 🌸"
      )}
    </button>
  );
}

function ConfettiBurst() {
  const colors = [
    "#F5C518",
    "#FF6B6B",
    "#4ECDC4",
    "#FFD93D",
    "#6BCB77",
    "#E8D48B",
  ];
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {colors.map((color, i) => (
        <div
          key={i}
          className="absolute top-1/2 left-1/2 w-3 h-3"
          style={{
            backgroundColor: color,
            marginLeft: i % 2 === 0 ? -20 - i * 8 : 12 + i * 8,
            marginTop: -6,
            borderRadius: i % 3 === 0 ? "50%" : "2px",
            animation: `confetti-fall 1.2s ease-out ${i * 0.08}s both`,
          }}
        />
      ))}
    </div>
  );
}

function SuccessView() {
  return (
    <div className="relative text-center py-8">
      <ConfettiBurst />
      <div className="animate-bounce-in border-4 border-black bg-[#F5C518] px-6 py-4 shadow-[6px_6px_0px_#000] mb-6 relative z-10">
        <p className="text-2xl font-bold uppercase tracking-tight">
          delivered!
        </p>
        <p className="text-lg mt-1">your flowers are on their way 🌸</p>
      </div>
    </div>
  );
}

function FormSection({
  flowerPath,
}: {
  flowerPath: string | null;
}) {
  const [state, formAction] = useActionState(sendFlowers, initialState);

  if (state.success) {
    return <SuccessView />;
  }

  return (
    <form action={formAction} className="space-y-4">
      <input type="hidden" name="flowerPath" value={flowerPath || ""} />

      <div>
        <label className="inline-block border-2 border-black bg-[#F5C518] text-black px-2 py-0.5 text-xs font-bold uppercase mb-1.5 shadow-[2px_2px_0px_#000]">
          recipient email
        </label>
        <input
          type="email"
          name="recipientEmail"
          required
          placeholder="friend@example.com"
          className="w-full border-4 border-black px-3 py-2 bg-white text-black shadow-[3px_3px_0px_#000] outline-none focus:shadow-[1px_1px_0px_#000] focus:translate-x-[2px] focus:translate-y-[2px] transition-all"
        />
      </div>

      <div>
        <label className="inline-block border-2 border-black bg-[#F5C518] text-black px-2 py-0.5 text-xs font-bold uppercase mb-1.5 shadow-[2px_2px_0px_#000]">
          email subject
        </label>
        <input
          type="text"
          name="subject"
          required
          placeholder="Have a nice day! :)"
          className="w-full border-4 border-black px-3 py-2 bg-white text-black shadow-[3px_3px_0px_#000] outline-none focus:shadow-[1px_1px_0px_#000] focus:translate-x-[2px] focus:translate-y-[2px] transition-all"
        />
      </div>

      <div>
        <label className="inline-block border-2 border-black bg-[#F5C518] text-black px-2 py-0.5 text-xs font-bold uppercase mb-1.5 shadow-[2px_2px_0px_#000]">
          your name
        </label>
        <input
          type="text"
          name="senderName"
          required
          placeholder="Alex"
          className="w-full border-4 border-black px-3 py-2 bg-white text-black shadow-[3px_3px_0px_#000] outline-none focus:shadow-[1px_1px_0px_#000] focus:translate-x-[2px] focus:translate-y-[2px] transition-all"
        />
      </div>

      <div>
        <label className="inline-block border-2 border-black bg-[#F5C518] text-black px-2 py-0.5 text-xs font-bold uppercase mb-1.5 shadow-[2px_2px_0px_#000]">
          message
        </label>
        <textarea
          name="message"
          required
          rows={4}
          placeholder="Have a nice day! Hope this brings a smile to your face."
          className="w-full border-4 border-black px-3 py-2 bg-white text-black shadow-[3px_3px_0px_#000] outline-none focus:shadow-[1px_1px_0px_#000] focus:translate-x-[2px] focus:translate-y-[2px] transition-all resize-none"
        />
      </div>

      {state.error && (
        <p
          className="text-red-600 font-bold text-sm"
          style={{ animation: "shake 0.4s ease-in-out" }}
        >
          {state.error}
        </p>
      )}

      <SubmitButton />
    </form>
  );
}

export default function FlowerPicker({ flowers }: { flowers: Flower[] }) {
  const [selectedFlower, setSelectedFlower] = useState<string | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [sectionKey, setSectionKey] = useState(0);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const el = dialogRef.current;
    if (!el) return;
    if (modalOpen) {
      el.showModal();
    } else {
      el.close();
    }
  }, [modalOpen]);

  function handleFlowerSelect(path: string) {
    setSelectedFlower(path);
    setModalOpen(true);
  }

  const handleClose = useCallback(() => {
    setModalOpen(false);
    setSelectedFlower(null);
    setSectionKey((k) => k + 1);
  }, []);

  return (
    <main className="flex-1 flex flex-col items-center px-4 py-8 sm:py-12 bg-white">
      <h1 className="text-4xl sm:text-5xl font-bold uppercase tracking-tight border-4 border-black bg-[#FFFBF0] px-6 py-3 shadow-[6px_6px_0px_#5B8C5A] mb-10 text-black">
        send flowers 💐
      </h1>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 sm:gap-5 max-w-3xl w-full justify-items-center">
        {flowers.map(({ path, name }, i) => (
          <button
            key={path}
            onClick={() => handleFlowerSelect(path)}
            className="relative cursor-pointer w-full animate-fade-in-up"
            style={{ animationDelay: `${i * 0.04}s` }}
          >
            <img
              src={path}
              alt={name}
              className="w-full h-auto transition-transform duration-300 hover:scale-105"
            />
          </button>
        ))}
      </div>

      <section className="mt-16 sm:mt-20 max-w-2xl w-full border-4 border-black bg-white px-6 sm:px-8 py-6 sm:py-8 shadow-[6px_6px_0px_#000]">
        <div className="space-y-5 text-sm sm:text-base leading-relaxed text-black/85">
          <p>
            there are flowers that were never delivered. bought, held, then
            carried back home in silence — still wrapped, still warm. they were
            meant for someone. they just never arrived.
          </p>
          <p>
            a crescent holds what a full moon cannot — the part still becoming,
            the light still gathering itself. most feelings live there too.
            between thinking of someone and telling them. between feeling
            everything and finding the words for none of it. crescentful was
            born in that space, for everyone who has ever stood at the edge of
            saying something and couldn&apos;t.
          </p>
          <p>
            because someone, somewhere, is thinking of you right now.
            they&apos;re just not sure how to cross the distance. so we gave
            them flowers instead — not as a substitute for words, but as the
            ones that arrive when words won&apos;t.
          </p>
          <p>
            not every feeling needs a reason. not every flower needs an
            occasion. some people just deserve to open their inbox and find
            something beautiful waiting. no explanation. no ceremony. just
            bloom.
          </p>
          <p className="!mt-8 text-center font-bold uppercase tracking-wider text-black">
            — this is crescentful. where the almost-said finally arrives. 🌸
          </p>
        </div>
      </section>

      {/*<section className="mt-8 max-w-lg w-full border-4 border-black bg-[#F5C518] px-6 py-5 shadow-[6px_6px_0px_#000] text-center">
        <p className="text-sm sm:text-base font-bold uppercase tracking-wide mb-3">
          want to send real flowers?
        </p>
        <a
          href="https://wa.me/9779712045928"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block border-4 border-black bg-white text-black px-5 py-2 font-bold uppercase text-sm shadow-[4px_4px_0px_#000] transition-all hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_#000]"
        >
          📲 message on whatsapp
        </a>
      </section>
*/}
      <dialog
        ref={dialogRef}
        className="w-[calc(100%-2rem)] max-w-lg bg-[#FFFBF0] border-4 border-black shadow-[8px_8px_0px_#000] p-0 m-auto open:flex"
        onClose={handleClose}
      >
        <div className="w-full p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold uppercase tracking-tight">
              send flowers
            </h2>
            <form method="dialog">
              <button className="border-4 border-black bg-white text-black px-3 py-1 font-bold uppercase text-sm shadow-[3px_3px_0px_#000] transition-all hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[2px_2px_0px_#000]">
                ✕
              </button>
            </form>
          </div>

          <FormSection
            key={sectionKey}
            flowerPath={selectedFlower}
          />
        </div>
      </dialog>
    </main>
  );
}
