import type { IconType } from 'react-icons';
import { FiCloud, FiGlobe, FiSliders, FiSun, FiUser, FiZap } from 'react-icons/fi';

const icons: Record<string, IconType> = {
  sun: FiSun,
  globe: FiGlobe,
  sliders: FiSliders,
  user: FiUser,
  cloud: FiCloud,
};

export function getFeatureIcon(icon: string): IconType {
  return icons[icon] ?? FiZap;
}
