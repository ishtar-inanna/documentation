import React from 'react';
import {useLocation} from '@docusaurus/router';
import {usePluginData} from '@docusaurus/useGlobalData';
import DropdownNavbarItem from '@theme/NavbarItem/DropdownNavbarItem';

export default function ProductSwitcher(props) {
  const {pathname} = useLocation();
  const {manuals, productByPath} = usePluginData('manual-catalog');
  if (!manuals.length) return null;

  const activeId = productByPath[pathname.replace(/\/+$/, '')];
  const current = manuals.find(manual => manual.id === activeId);
  const items = manuals.map(manual => ({
    label: manual.title,
    to: manual.link,
    isActive: () => manual.id === activeId,
  }));

  return (
    <DropdownNavbarItem
      {...props}
      label={current?.title ?? 'Select product'}
      items={items}
    />
  );
}
