import "server-only";
import QRCode from "qrcode";

/**
 * A QR code as an SVG string, drawn on the server when the page is rendered:
 * nothing runs in the browser and no QR service is called.
 */
export function qrSvg(url: string): Promise<string> {
  return QRCode.toString(url, {
    type: "svg",
    errorCorrectionLevel: "M",
    margin: 2,
    color: { dark: "#1B1916", light: "#FFFFFF" },
  });
}
