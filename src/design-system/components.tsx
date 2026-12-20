import NextLink from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode, TextareaHTMLAttributes, SelectHTMLAttributes } from "react";
import { contracts } from "./generated/contracts";

type Contract<I extends (typeof contracts)[number]["id"]> = Extract<(typeof contracts)[number], {id:I}>;
type Variant<I extends (typeof contracts)[number]["id"]> = Contract<I>["variants"][number];
type Size<I extends (typeof contracts)[number]["id"]> = Contract<I>["sizes"][number];
type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {variant?:Variant<"Button">; size?:Size<"Button">};
export function Button({variant="primary",size="md",type="button",className="",...props}:ButtonProps) {
  return <button {...props} type={type} className={`ns-action ns-action--${variant} ns-action--${size} ${className}`}/>;
}
type LinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {href:string;variant?:Variant<"Link">;size?:Size<"Link">};
export function Link({href,variant="text",size="md",className="",...props}:LinkProps) {
  const classes = `ns-action ns-action--${variant} ns-action--${size} ${className}`;
  return href.startsWith("/") && !href.startsWith("//")
    ? <NextLink {...props} href={href} className={classes}/>
    : <a {...props} href={href} className={classes}/>;
}
export function Card({children,variant="default",className=""}:{children:ReactNode;variant?:Variant<"Card">;className?:string}) {
  return <article className={`ns-card ns-card--${variant} ${className}`}>{children}</article>;
}
export function Status({children,variant="neutral"}:{children:ReactNode;variant?:Variant<"Status">}) {
  return <span className={`ns-status ns-status--${variant}`}>{children}</span>;
}
type TextareaProps = TextareaHTMLAttributes<HTMLTextAreaElement> & {id:string;label:string;wrapperClassName?:string};
export function Textarea({id,label,wrapperClassName="",className="",...props}:TextareaProps) {
  return <div className={`ns-field ${wrapperClassName}`}><label htmlFor={id}>{label}</label><textarea {...props} id={id} className={`ns-textarea ${className}`}/></div>;
}
type TextProps = {as?:"p"|"span"|"h1"|"h2"|"h3"|"h4";variant?:Variant<"Text">;tone?:"primary"|"secondary"|"accent";children:ReactNode;className?:string};
export function Text({as:Tag="p",variant="body",tone="primary",children,className=""}:TextProps) {
  return <Tag className={`ns-text ns-text--${variant} ns-text--${tone} ${className}`}>{children}</Tag>;
}
export function Container({children,className=""}:{children:ReactNode;className?:string}) {
  return <div className={`ns-container ${className}`}>{children}</div>;
}

type SelectProps = SelectHTMLAttributes<HTMLSelectElement> & {id:string;label:string;wrapperClassName?:string};
export function Select({id,label,wrapperClassName="",className="",children,...props}:SelectProps) {
  return <div className={`ns-field ${wrapperClassName}`}><label htmlFor={id}>{label}</label><select {...props} id={id} className={`ns-select ${className}`}>{children}</select></div>;
}
