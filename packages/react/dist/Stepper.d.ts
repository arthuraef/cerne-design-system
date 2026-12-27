/** Stepper (stepper.md): sem primitiva Aria equivalente — lista ordenada
 * do núcleo. Informa; navegar é Button/link separado. */
export interface CerneStep {
    label: string;
    description?: string;
}
export interface CerneStepperProps {
    steps: CerneStep[];
    /** Índice (0-based) da etapa atual. */
    current: number;
    orientation?: 'horizontal' | 'vertical';
    ariaLabel?: string;
}
export declare function CerneStepper({ steps, current, orientation, ariaLabel }: CerneStepperProps): import("react").JSX.Element;
