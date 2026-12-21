"use client";
import { useState } from "react";
import { Button, Card, Container, Link, Select, Status, Text, Textarea } from "@/design-system/components";
import type { Composition, CompositionNode } from "@/design-system/agent/validator";

function render(node:CompositionNode,path:string,onAction:(label:string)=>void):React.ReactNode {
  const props=node.props;
  const text=String(props.text??"");
  const children=node.children?.map((child,i)=>render(child,path+"-"+i,onAction));
  switch(node.component){
    case "Container":return <Container key={path} className="grid grid-cols-1 gap-4 !px-0">{children}</Container>;
    case "Card":return <Card key={path} className="grid grid-cols-1 gap-3 !p-3 sm:!p-6" variant={props.variant as "default"|"flat"|undefined}>{children}</Card>;
    case "Text":return <Text key={path} as={props.as as "p"|"span"|"h3"|"h4"|undefined} variant={props.variant as "label"|"body"|"heading"|"display"|undefined} tone={props.tone as "primary"|"secondary"|"accent"|undefined}>{text}</Text>;
    case "Status":return <Status key={path} variant={props.variant as "neutral"|"positive"|"attention"|undefined}>{text}</Status>;
    case "Button":return <div key={path}><Button className="max-w-full" variant={props.variant as "primary"|"secondary"|"quiet"|undefined} size={props.size as "sm"|"md"|"lg"|undefined} disabled={props.disabled===true} onClick={()=>onAction(text)}>{text}</Button></div>;
    case "Link":return <div key={path}><Link className="max-w-full" href={String(props.href)} variant={props.variant as "primary"|"secondary"|"quiet"|"text"|undefined} size={props.size as "sm"|"md"|"lg"|undefined}>{text}</Link></div>;
    case "Textarea":return <Textarea key={path} id={"lab-"+path} label={String(props.label)} wrapperClassName="min-w-0" className="min-w-0" placeholder={typeof props.placeholder==="string"?props.placeholder:undefined} rows={typeof props.rows==="number"?props.rows:3}/>;
    case "Select":return <Select key={path} id={"lab-"+path} label={String(props.label)} wrapperClassName="min-w-0" className="min-w-0">{(props.options as string[]).map(option=><option key={option} value={option}>{option}</option>)}</Select>;
    default:return null;
  }
}
// Only receive a successful validator result; never execute input as JSX or HTML.
export function CompositionPreview({document}:{document:Composition}){
  const [action,setAction]=useState("");
  return <div className="grid grid-cols-1 gap-4 [overflow-wrap:anywhere]">{render(document.root,"root",setAction)}<p role="status" className="text-sm text-muted">{action?"Local preview action: "+action+". No changes were made.":""}</p></div>;
}
