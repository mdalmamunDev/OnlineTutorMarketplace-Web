import type { Metadata } from "next";
import { Alegreya_Sans } from "next/font/google";
import { appConfig } from "@/config";
import { AppProviders } from "@/providers/app-providers";
import "./globals.css";
import { ConfigProvider } from "antd";

/**
 * Brand typeface: Alegreya Sans in 400/500/700.
 *
 * Only the three weights the design uses are downloaded, which is why
 * `font-medium` is the default body weight and `font-bold` is reserved for
 * headings - the font has no 600, so `font-semibold` must not be used.
 */
const alegreyaSans = Alegreya_Sans({
  variable: "--font-alegreya-sans",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: appConfig.name + " - " + appConfig.tagline,
    template: "%s | " + appConfig.name,
  },
  description: appConfig.description,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={alegreyaSans.variable + " h-full antialiased"}>
      <body className="flex min-h-full flex-col">
        <ConfigProvider
          theme={{
            token: {
              // Global theme tokens
              colorPrimary: '#e03a00',
              borderRadius: 4,
            },
            components: {
              // Component-level overrides
              Button: {
                borderRadius: 6,
              },
              Input: {
                activeBorderColor: '#40a9ff',
              },
            },
          }}
        >
          <AppProviders>
            {children}
          </AppProviders>

        </ConfigProvider>
      </body>
    </html>
  );
}