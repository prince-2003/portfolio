"use client";

import type { HomeSectionsConfig } from "@/types";
import { memo, type RefObject } from "react";
import SplitText from "../SplitText";

interface ManifestoStageProps {
  stageRef: RefObject<HTMLElement | null>;
  statement: string;
  config: HomeSectionsConfig["manifesto"];
  number: string;
}

function ManifestoStage({
  stageRef,
  statement,
  config,
  number,
}: ManifestoStageProps) {
  return (
    <section
      ref={stageRef}
      data-track-section="manifesto"
      data-track-number={number}
      aria-label="Engineering Manifesto"
      className="stage-pinned border-t-[1.5px] border-[var(--ink)] bg-[var(--cream)] text-[var(--ink)]"
      style={{ height: `${config.scrollSvh}svh` }}
    >
      <div className="stage__sticky stage-frame flex items-center justify-center">
        <div className="mx-auto flex w-full max-w-[1440px] flex-col items-center justify-center">
          <p className="mono-furniture mb-6 text-[var(--red)]" data-rev="">
            {number} / {config.label}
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

export default memo(ManifestoStage);
