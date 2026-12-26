/**
 * While translations are missing, their pages show the English text, so that the site can be built.
 * Set it to false when all languages are there: from then on a missing file stops the build and the tests.
 * In CI missing files always fail the tests, so a page with the wrong language is never deployed.
 */
export const ENGLISH_FALLBACK: boolean = false;
