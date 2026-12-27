/** @jsxRuntime automatic */
import { describe, it, expect } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import RichText from "./RichText.jsx";

const html = (t) => renderToStaticMarkup(<div><RichText text={t} /></div>);

describe("RichText", () => {
  it("turns Gemini's Markdown into clean elements", () => {
    const out = html(
      "### What the Gene Does\nThe *HFE* gene regulates iron.\nIt is **rs1800562**.\n" +
      "See the [ClinVar Record Page](https://www.ncbi.nlm.nih.gov/clinvar/variation/9/).",
    );
    expect(out).not.toMatch(/###|\*\*|\]\(/);
    expect(out).toContain('<p class="rt-h">What the Gene Does</p>');
    expect(out).toContain("<em>HFE</em>");
    expect(out).toContain("<strong>rs1800562</strong>");
    expect(out).toContain('href="https://www.ncbi.nlm.nih.gov/clinvar/variation/9/"');
  });

  it("links bare web addresses without the final full stop", () => {
    const out = html("See the record at https://www.ncbi.nlm.nih.gov/clinvar/variation/9/.");
    expect(out).toContain('<a href="https://www.ncbi.nlm.nih.gov/clinvar/variation/9/"');
    expect(out).toContain("</a>.");
  });

  it("never renders HTML from the model", () => {
    const out = html('<img src=x onerror="alert(1)"> [x](javascript:alert(1))');
    expect(out).not.toContain("<img");
    expect(out).not.toContain('href="javascript');
  });
});
