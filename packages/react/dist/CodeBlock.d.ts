/** CodeBlock (code-block.md): pre/code, copiar com feedback em região viva. */
export interface CerneCodeBlockProps {
    code: string;
    language?: string;
    copyable?: boolean;
    description?: string;
    diagram?: boolean;
}
export declare function CerneCodeBlock({ code, language, copyable, description, diagram }: CerneCodeBlockProps): import("react").JSX.Element;
