import { HTMLAttributes } from "react";

/**
 * WHAT THE FUME — ScentNote.
 * One row of the olfactory pyramid: a mono tier label + the note name.
 */
export interface ScentNoteProps extends HTMLAttributes<HTMLDivElement> {
  /** Tier label, e.g. "TOP" | "HEART" | "BASE". */
  tier: string;
  /** The note, e.g. "Smoked oud". */
  name: string;
}

export declare function ScentNote(props: ScentNoteProps): JSX.Element;

/** Renders an array of notes as a pyramid. */
export interface ScentPyramidProps {
  notes: { tier: string; name: string }[];
  className?: string;
}
export declare function ScentPyramid(props: ScentPyramidProps): JSX.Element;

export default ScentNote;
