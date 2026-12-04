import { Fragment } from "react";

/** Renders `**bold**` fragments from the copy files as <b>. */
export function Rich({ text }: { text: string }) {
  return (
    <>
      {text.split("**").map((part, i) =>
        i % 2 === 1 ? <b key={i}>{part}</b> : <Fragment key={i}>{part}</Fragment>
      )}
    </>
  );
}
