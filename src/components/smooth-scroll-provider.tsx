"use client";

import { Lenis } from "lenis/react";
import { ReactNode } from "react";

export function SmoothScrollProvider({ children }: { children: ReactNode }) {
    return (
        <Lenis root>
            {children}
        </Lenis>
    );
}
