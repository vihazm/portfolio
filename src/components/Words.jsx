import { Fragment } from "react";

/* Splits text into words that can be lit individually. */
export default function Words({ text }) {
  return text.split(" ").map((word, i) => (
    <Fragment key={i}>
      {i > 0 && " "}
      <span className="wd">{word}</span>
    </Fragment>
  ));
}
