import type { ReactNode } from 'react';
/** Kbd (kbd.md): chip mono estático, nunca botão nem focável. */
export function CerneKbd({children}:{children:ReactNode}){return <kbd className="ds-kbd">{children}</kbd>;}
