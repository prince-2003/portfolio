"use client";

import type { RefObject } from "react";
import SplitText from "../SplitText";

interface ManifestoStageProps {
  stageRef: RefObject<HTMLElement | null>;
  statement: string;
}

export default function ManifestoStage({
  stageRef,
  statement,
}: ManifestoStageProps) {
  return (
    <section
      ref={stageRef}
      aria-label="Engineering Manifesto"
      className="stage-pinned border-t-[1.5px] border-[var(--ink)] bg-[var(--cream)] text-[var(--ink)]"
      style={{ height: "260svh" }}
    >
      <div className="stage__sticky flex items-center justify-center px-4 pt-12 sm:px-6">
        <div className="mx-auto flex w-full max-w-[1440px] flex-col items-center justify-center">
          <p className="mono-furniture mb-6 text-[var(--red)]" data-rev="">
            02 / ENGINEERING THESIS
          </p>

          <div
            className="manifesto-lockup font-display-anton text-center"
            data-split-words=""
          >
            <div className="manifesto-base">
              <SplitText text={statement} observeSelf={false} />
            </div>
            <div className="manifesto-fill" aria-hidden="true">
              <SplitText text={statement} observeSelf={false} ariaHidden />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
