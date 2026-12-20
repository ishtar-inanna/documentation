import {usePluginData} from '@docusaurus/useGlobalData';
import {BookOpen, Rocket, Layers, Wrench, Search, ClipboardCheck, Ruler, FileText} from 'lucide-react';

const icons = {
  book: BookOpen,
  rocket: Rocket,
  layers: Layers,
  wrench: Wrench,
  search: Search,
  checklist: ClipboardCheck,
  ruler: Ruler,
  file: FileText,
};

export default function useManuals() {
  const {manuals} = usePluginData('manual-catalog');
  return manuals.map(manual => ({
    ...manual,
    icon: Object.hasOwn(icons, manual.icon) ? icons[manual.icon] : BookOpen,
  }));
}
