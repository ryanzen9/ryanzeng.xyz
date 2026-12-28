import Script from "next/script";

const ASCII_MAGIC_SCRIPT = "https://www.ascii-magic.com/ascii/ascii.js";

type AsciiArtProps = {
  piece: string;
  look: "dots";
};

declare module "react" {
  namespace JSX {
    interface IntrinsicElements {
      "ascii-art": AsciiArtProps;
    }
  }
}

export function AsciiArt(props: AsciiArtProps) {
  return (
    <>
      <Script
        src={ASCII_MAGIC_SCRIPT}
        type="module"
        strategy="afterInteractive"
      />
      <ascii-art {...props} />
    </>
  );
}
