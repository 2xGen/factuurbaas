import React from 'react';
import MortgageLeadCTA from '@/components/leads/MortgageLeadCTA';
import { isHypotheekGuideSlug } from '@/lib/hypotheekHub';

export function withMortgageCtas(content, slug) {
  if (
    slug === 'hypotheek-voor-startende-zzpers' ||
    slug === 'hypotheek-als-zzper-hoe-werkt-het' ||
    slug === 'winst-uit-onderneming-voor-hypotheek' ||
    slug === 'hypotheek-met-eenmanszaak' ||
    slug === 'welk-inkomen-telt-voor-hypotheek-als-zzper'
  ) {
    return content;
  }
  if (!isHypotheekGuideSlug(slug) || !React.isValidElement(content)) return content;

  const children = React.Children.toArray(content.props.children);
  const h2Indexes = children.reduce((indexes, child, index) => {
    if (React.isValidElement(child) && child.type === 'h2') indexes.push(index);
    return indexes;
  }, []);

  let insertAt = children.length;
  if (h2Indexes.length >= 2) insertAt = h2Indexes[Math.floor(h2Indexes.length / 2)];
  else if (h2Indexes.length === 1) insertAt = h2Indexes[0] + 1;

  const next = [...children];
  next.splice(insertAt, 0, <MortgageLeadCTA key="hypotheek-cta" variant="article-inline" />);
  return React.cloneElement(content, {}, next);
}
