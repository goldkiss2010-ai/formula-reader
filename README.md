# Formula Reader — experimental 0.1

A local-first reading aid for mathematical notation, not a solver. LaTeX → KaTeX MathML → conservative Japanese structural text. MathML input is also accepted. No TTS, AI, OCR, or external inference API. KaTeX 0.16.22 (MIT) is loaded from jsDelivr; first load requires network. Formula text is processed locally. For fully offline use, vendor KaTeX and its assets.

## Run

```powershell
python -m http.server 8002
```

Open http://localhost:8002/ in Chrome or Edge from the extracted directory. Ctrl+Enter converts. Example formulas are included. Unknown operators/structures are flagged; this is not a semantic interpretation or a substitute for the original formula. Implicit products/function application and quantifier scope require further work. Some Japanese output is intentionally literal.

## Next steps

- Integrate MathCAT (MIT): compare Japanese ClearSpeak/SimpleSpeak plain text from `get_spoken_text`, with TTS None. Browser binding not yet verified.
- Compare SRE (Apache-2.0) semantic trees and English output. No SRE code included.
- Improve Japanese syntax rules for quantified statements, relations, function application, integrals, matrices and grouping. Add fixtures and provenance.
- Connect Formula OCR only after text conversion is reliable.

References: https://katex.org/ ; https://daisy.github.io/MathCAT/callers.html ; https://github.com/Speech-Rule-Engine/speech-rule-engine

## Verification

Independent rule engine smoke tests: `node test.mjs`. Browser UI and CDN-based conversion require real-browser verification. License for original project code not yet selected; choose before public distribution. No third-party binaries bundled.
