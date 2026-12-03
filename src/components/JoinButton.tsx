"use client";

import type { MouseEvent, ReactNode } from "react";
import { trackJoin } from "@/lib/join";

type Props = {
  /** Onde o botão está na página (vai no evento, para comparar posições). */
  placement: string;
  className?: string;
  children: ReactNode;
};

/**
 * Link para /entrar. É um <a> comum (funciona sem JavaScript); no clique
 * dispara o evento Lead no Pixel e repassa UTMs/fbclid para o redirecionador.
 */
export function JoinButton({ placement, className, children }: Props) {
  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    event.currentTarget.href = trackJoin(window.location.search, placement);
  }

  return (
    <a
      href="/entrar"
      rel="nofollow"
      onClick={handleClick}
      className={className}
      data-placement={placement}
    >
      {children}
    </a>
  );
}
