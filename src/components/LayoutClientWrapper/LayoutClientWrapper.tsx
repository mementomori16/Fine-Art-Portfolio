"use client";

import React, { useState } from "react";
import { usePathname } from "next/navigation";
import MysteriousCurtain from "../MysteriousCurtain/MysteriousCurtain";

// true = шторка включена, false = выключена (сайт открывается сразу)
const CURTAIN_ENABLED = false;

interface LayoutClientManagerProps {
  children: React.ReactNode;
}

export default function LayoutClientManager({ children }: LayoutClientManagerProps) {
  const pathname = usePathname();
  const isHome = pathname === "/" || /^\/(de|fr|ru)\/?$/.test(pathname);
  const [curtainHasOpened, setCurtainHasOpened] = useState(false);

  if (isHome) {
    const childrenArray = React.Children.toArray(children);
    const hero = childrenArray[0];
    const rest = childrenArray.slice(1);

    if (!CURTAIN_ENABLED) {
      return (
        <>
          {React.isValidElement(hero)
            ? React.cloneElement(hero as React.ReactElement<{ start?: boolean }>, { start: true })
            : hero}
          {rest}
        </>
      );
    }

    return (
      <>
        <MysteriousCurtain
          forceOpen={curtainHasOpened}
          onOpen={() => setCurtainHasOpened(true)}
        >
          {hero}
        </MysteriousCurtain>
        {rest}
      </>
    );
  }

  return <>{children}</>;
}