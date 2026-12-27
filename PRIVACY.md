# Privacy policy

This policy covers the Your Variants app for macOS and the yourvariants web version. It was last updated on 27 December 2026.

## Summary

Your DNA file never leaves your computer. The app has no accounts, no analytics, no ads and no tracking. The developer receives no data from you.

## What stays on your computer

- The raw DNA file you open. It is read and analysed locally and is never uploaded.
- Your results, filters and exports.
- Your Gemini API key, if you set one. It is stored in the macOS keychain.

## What the app downloads

On first launch the app downloads a copy of the public ClinVar database from this project's GitHub releases. The download contains no information about you. GitHub may log the request like any web download.

The app also loads fonts from Google Fonts, which sends a standard web request with no personal data.

## Optional AI features

The AI features are off until you add your own Google Gemini API key. When you use them, the app sends a request directly from your computer to Google:

- **Explain:** sends public facts about one variant, such as its rsID, gene, ClinVar classification and condition. It does not send your genotype or your file.
- **Trait questions:** send your question and your genotype at the few markers for that one trait. Nothing else from your file is sent.

These requests go to Google under your own API key and your own agreement with Google. Google's terms and privacy policy apply to them. How Google may keep and use this data depends on those terms and on where you are. Outside the EU, the UK and Switzerland, Google may use requests on its free tier to improve its products. Inside those regions, Google's paid-service data terms apply. If you do not want Google to receive this data, do not use the AI features.

## Data the developer receives

None. The app has no server, and the developer cannot see your files, results, questions or API key.

## Children

The app is not directed at children.

## Contact

Questions about this policy: open an issue at https://github.com/CoteanOS/your-variants/issues
