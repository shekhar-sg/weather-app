import BaseLayout from "@c/layout";
import ThemeRegistry from "@theme/theme-registry";
import type { ReactNode } from "react";
import "../../node_modules/swiper/swiper-bundle.css";

interface RootLayoutProps {
  children: ReactNode;
}

const RootLayout = (props: RootLayoutProps) => {
  const { children } = props;

  return (
    <html lang="en">
      <ThemeRegistry>
        <body>
          <BaseLayout>{children}</BaseLayout>
        </body>
      </ThemeRegistry>
    </html>
  );
};
export default RootLayout;
