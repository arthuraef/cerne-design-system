/** Divider (divider.md): hr semântico ou decorativo redundante. */
export interface CerneDividerProps { strong?:boolean; decorative?:boolean }
export function CerneDivider({strong=false,decorative=false}:CerneDividerProps){
  const cls=`ds-divider${strong?' ds-divider--strong':''}`;
  return decorative?<div className={cls} aria-hidden="true"/>:<hr className={cls}/>;
}
