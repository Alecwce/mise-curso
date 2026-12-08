import type React from 'react';
import { Callout, type CalloutProps } from './Callout';

export interface AdmonitionProps extends CalloutProps {}

export const Admonition: React.FC<AdmonitionProps> = (props) => {
  return <Callout {...props} />;
};
