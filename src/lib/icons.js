// Iconițe Phosphor (licență MIT), încărcate ca SVG inline.
import strategy from '@phosphor-icons/core/assets/fill/strategy-fill.svg?raw';
import fingerprint from '@phosphor-icons/core/assets/fill/fingerprint-fill.svg?raw';
import filmSlate from '@phosphor-icons/core/assets/fill/film-slate-fill.svg?raw';
import megaphone from '@phosphor-icons/core/assets/fill/megaphone-fill.svg?raw';
import rocket from '@phosphor-icons/core/assets/fill/rocket-launch-fill.svg?raw';
import forkKnife from '@phosphor-icons/core/assets/fill/fork-knife-fill.svg?raw';
import storefront from '@phosphor-icons/core/assets/fill/storefront-fill.svg?raw';
import car from '@phosphor-icons/core/assets/fill/car-fill.svg?raw';
import buildings from '@phosphor-icons/core/assets/fill/buildings-fill.svg?raw';
import tshirt from '@phosphor-icons/core/assets/fill/t-shirt-fill.svg?raw';
import lotus from '@phosphor-icons/core/assets/fill/flower-lotus-fill.svg?raw';
import firstAid from '@phosphor-icons/core/assets/fill/first-aid-kit-fill.svg?raw';
import graduation from '@phosphor-icons/core/assets/fill/graduation-cap-fill.svg?raw';
import mobile from '@phosphor-icons/core/assets/fill/device-mobile-fill.svg?raw';
import cart from '@phosphor-icons/core/assets/fill/shopping-cart-fill.svg?raw';
import camera from '@phosphor-icons/core/assets/fill/camera-fill.svg?raw';

const clean = (s) => s.replace('<svg ', '<svg aria-hidden="true" focusable="false" ');

export const STEP_ICONS = [strategy, fingerprint, filmSlate, megaphone, rocket].map(clean);
export const INDUSTRY_ICONS = [forkKnife, storefront, car, buildings, tshirt, lotus, firstAid, graduation, mobile, cart].map(clean);
export const CAMERA = clean(camera);

export const LOGO_PATH = 'M9.6 9.6H38.4V22.4L32 16H16V20.8H30.4L24 27.2H16V32H25.6L19.2 38.4H9.6V9.6Z';
export const logo = (fill = 'currentColor', size = 48) =>
  `<svg width="${size}" height="${size}" viewBox="0 0 48 48" aria-hidden="true"><path d="${LOGO_PATH}" fill="${fill}"/></svg>`;
