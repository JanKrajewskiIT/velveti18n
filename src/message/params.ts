import type { JSX } from '@solidjs/web';

type MessageParamValue = string | number | boolean | Date | null | undefined;

export type TagHandler = (children: JSX.Element) => JSX.Element;

export type MessageParams = Readonly<Record<string, MessageParamValue>>;

export type RichMessageParams = Readonly<Record<string, MessageParamValue | TagHandler>>;
