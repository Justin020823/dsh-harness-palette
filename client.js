/**
 * Solid color palettes for DeepSeek Harness.
 *
 * "default" never registers a theme or overrides a token. Curated schemes have
 * matching light and dark color tables. "custom" exposes background, accent,
 * and brand identity colors; surfaces, text, borders, and interaction tones are derived
 * automatically, with matching built-in colors reusing the built-in table.
 * Every scheme keeps the user's Harness appearance preference untouched.
 */
(function () {
  'use strict';

  const PACKAGE_ID = '@justin020823/dsh-harness-palette';
  const LEGACY_PACKAGE_IDS = Object.freeze([
    '@local/harness-palette',
    'dsh-harness-palette',
  ]);
  const PANEL_ID = 'dsh-harness-palette';
  const LOCALE_NAMESPACE = 'harness.palette';
  const STORAGE_KEY = 'dsh.dsh-harness-palette.v1';
  const LEGACY_STORAGE_KEY = 'dsh.harness-palette.v1';
  const SHARE_URL = '/dsh-harness-palette/share/package.tgz';
  const SHARE_FILENAME = 'dsh-harness-palette-1.7.1.tgz';
  const SHARE_MEDIA_TYPE = 'application/x-compressed-tar';
  const PALETTE_EXPORT_FILENAME = 'dsh-harness-palette-colors-1.7.1.json';
  const PALETTE_EXPORT_FORMAT = 'dsh-harness-palette-colors';
  const LEGACY_PALETTE_EXPORT_FORMAT = 'harness-palette-colors';
  const LEGACY_CUSTOM_EXPORT_FORMAT = 'harness-palette-custom';
  const PALETTE_EXPORT_VERSION = 1;
  const PALETTE_EXPORT_MAX_BYTES = 64 * 1024;
  // Official Harness fish mark path from @deepseek-ai/dsh-client-ui-primitives FishLogo.
  const HARNESS_FISH_PATH = 'M22.9168 1.43018C22.6713 1.31018 22.5658 1.53918 22.4223 1.65519C22.3733 1.69269 22.3318 1.74169 22.2903 1.78669C21.9317 2.1697 21.5127 2.42121 20.9657 2.39121C20.1657 2.34621 19.4827 2.59771 18.8787 3.20973C18.7502 2.45521 18.3236 2.0047 17.6746 1.71569C17.3351 1.56568 16.9916 1.41518 16.7536 1.08867C16.5876 0.856163 16.5421 0.597155 16.4591 0.341647C16.4061 0.187643 16.3536 0.0301382 16.1761 0.00363739C15.9836 -0.0263635 15.9081 0.135141 15.8326 0.270145C15.5306 0.822162 15.4136 1.43018 15.4251 2.0462C15.4516 3.43174 16.0366 4.53527 17.1991 5.3203C17.3311 5.4103 17.3651 5.5003 17.3236 5.63181C17.2441 5.90231 17.1501 6.16482 17.0671 6.43533C17.0141 6.60784 16.9351 6.64584 16.7501 6.57033C16.1121 6.30383 15.5611 5.90931 15.074 5.4328C14.2475 4.63328 13.5 3.75075 12.568 3.05973C12.349 2.89822 12.13 2.74822 11.9034 2.60522C10.9524 1.68169 12.028 0.923165 12.277 0.833162C12.5375 0.739159 12.3675 0.41615 11.5259 0.42015C10.6844 0.42365 9.91439 0.705658 8.93286 1.08117C8.78935 1.13767 8.63835 1.17867 8.48384 1.21267C7.59332 1.04367 6.66829 1.00617 5.70226 1.11517C3.88321 1.31768 2.43016 2.1777 1.36213 3.64575C0.0790928 5.4103 -0.222916 7.41536 0.146595 9.50642C0.535106 11.7105 1.66014 13.535 3.38869 14.9616C5.18125 16.4406 7.24581 17.1657 9.60138 17.0266C11.0319 16.9441 12.6245 16.7526 14.421 15.2321C14.874 15.4576 15.3496 15.5476 16.1381 15.6151C16.7456 15.6716 17.3306 15.5851 17.7836 15.4911C18.4931 15.3411 18.4441 14.6841 18.1876 14.5636C16.1081 13.595 16.5646 13.9891 16.1496 13.67C17.2061 12.42 18.8202 10.1979 19.3182 7.17235C19.3672 6.83834 19.4297 6.36783 19.4222 6.09732C19.4182 5.93231 19.4562 5.86831 19.6447 5.84931C20.1657 5.78931 20.6712 5.64681 21.1357 5.3913C22.4833 4.65528 23.0268 3.44624 23.1548 1.9972C23.1738 1.77569 23.1508 1.54668 22.9168 1.43018ZM11.1749 14.4736C9.15936 12.889 8.18184 12.3675 7.77832 12.39C7.40081 12.4125 7.46881 12.8445 7.55182 13.126C7.63882 13.404 7.75182 13.5955 7.91033 13.8396C8.01983 14.0011 8.09533 14.2411 7.80083 14.4216C7.15181 14.8231 6.02327 14.2866 5.97027 14.2601C4.65673 13.4865 3.5587 12.4655 2.78467 11.069C2.03715 9.72493 1.60314 8.28289 1.53164 6.74384C1.51264 6.37233 1.62214 6.24082 1.99215 6.17332C2.47916 6.08332 2.98118 6.06432 3.46769 6.13582C5.52476 6.43633 7.27581 7.35586 8.74385 8.8129C9.58188 9.64243 10.2159 10.634 10.8689 11.6025C11.5634 12.631 12.3105 13.611 13.262 14.4146C13.598 14.6961 13.866 14.9101 14.1225 15.0681C13.349 15.1546 12.058 15.1731 11.1749 14.4746L11.1749 14.4736ZM12.141 8.25988C12.141 8.09488 12.273 7.96338 12.439 7.96338C12.4765 7.96338 12.5105 7.97088 12.541 7.98188C12.5825 7.99688 12.6205 8.01938 12.6505 8.05338C12.7035 8.10588 12.7335 8.18088 12.7335 8.25988C12.7335 8.42489 12.6015 8.55639 12.4355 8.55639C12.2695 8.55639 12.141 8.42489 12.141 8.25988ZM15.1415 9.79893C14.949 9.87793 14.7565 9.94544 14.5715 9.95294C14.2845 9.96794 13.9715 9.85143 13.8015 9.70893C13.5375 9.48742 13.3485 9.36342 13.2695 8.97691C13.2355 8.8119 13.2545 8.55639 13.2845 8.40989C13.3525 8.09438 13.277 7.89187 13.0545 7.70787C12.8735 7.55786 12.643 7.51636 12.39 7.51636C12.2955 7.51636 12.209 7.47486 12.1445 7.44136C12.039 7.38886 11.9519 7.25735 12.035 7.09585C12.0615 7.04335 12.19 6.91584 12.22 6.89334C12.5635 6.69784 12.9595 6.76184 13.326 6.90834C13.6655 7.04735 13.9225 7.30236 14.292 7.66287C14.6695 8.09838 14.7375 8.21838 14.9525 8.54539C15.1225 8.8009 15.277 9.06341 15.3831 9.36392C15.4471 9.55142 15.3641 9.70493 15.1415 9.79893Z';
  // Native Harness structural-border alphas (built theme tokens). Keeping the
  // overlays translucent lets one token stay quiet on the page and clearer on
  // raised buttons, dividers, inputs, and separators alike.
  const NATIVE_BORDER_ALPHA = Object.freeze({
    light: Object.freeze({ l1: 10 / 255, l2: 26 / 255, l2Thin: 26 / 255, l3: 31 / 255, l4: 41 / 255 }),
    dark: Object.freeze({ l1: 15 / 255, l2: 31 / 255, l2Thin: 15 / 255, l3: 41 / 255, l4: 51 / 255 }),
  });
  // Native hover is a translucent overlay, not a precomputed surface color.
  // Active uses a stronger native step so current rows remain distinguishable.
  const INTERACTION_HOVER_ALPHA = Object.freeze({ light: 15 / 255, dark: 20 / 255 });
  const INTERACTION_ACTIVE_ALPHA = Object.freeze({ light: 26 / 255, dark: 36 / 255 });
  const INTERACTION_HOVER_ACCENT_ALPHA = Object.freeze({ light: 36 / 255, dark: 61 / 255 });
  // Settings-page fills follow native selection steps: a barely darker option
  // in light mode, a clearer lift in dark; the settings nav is one quiet step
  // from the settings surface itself.
  const APPEARANCE_SELECTED_MIX = Object.freeze({ light: 0.041, dark: 0.08 });
  const SETTINGS_NAV_ACTIVE_MIX = Object.freeze({ light: 0.08, dark: 0.125 });
  const HEX_COLOR = /^#[0-9a-fA-F]{6}$/;
  const DARK_FOREGROUND = '#171816';
  const LIGHT_FOREGROUND = '#F8F6F0';
  // Deepest of the native inverse toast surfaces. Accent-colored text placed
  // on an inverse surface must stay legible against this fixed backdrop.
  const INVERSE_BACKDROP = '#353638';
  const MIN_TEXT_CONTRAST = 4.5;
  // These are the three colors a user can adjust for a custom scheme. Surface,
  // text, border, and interaction tones are derived from them.
  const CUSTOM_ROLES = Object.freeze(['background', 'accent', 'brand']);
  const COLOR_SCHEMES = Object.freeze(['light', 'dark']);
  const CUSTOM_COLOR_ERROR = 'Custom colors need solid #RRGGBB background, accent, and brand identity values';
  const BADGE_BG_TOKEN = '--dsh-harness-badge-bg';
  const BADGE_FG_TOKEN = '--dsh-harness-badge-fg';
  const MODEL_BADGE_FG_TOKEN = '--dsh-harness-model-badge-fg';
  const MODEL_NAME_FG_TOKEN = '--dsh-harness-model-name-fg';
  const PREVIEW_BADGE_BG_TOKEN = '--dsh-harness-preview-badge-bg';
  const PREVIEW_BADGE_FG_TOKEN = '--dsh-harness-preview-badge-fg';
  const SEND_BG_TOKEN = '--dsh-harness-send-bg';
  const SEND_HOVER_TOKEN = '--dsh-harness-send-hover';
  const SEND_FG_TOKEN = '--dsh-harness-send-fg';
  const COMPOSER_BG_TOKEN = '--dsh-harness-composer-bg';
  const COMPOSER_ADD_BG_TOKEN = '--dsh-harness-composer-add-bg';

  // Representative Harness colors from the 0.4 theme sheets. These are only
  // previews and editor defaults; "default" and untouched "custom" never
  // apply a token layer, so Harness keeps its own resolved colors.
  const NATIVE_COLORS = Object.freeze({
    light: Object.freeze({ background: '#FFFFFF', accent: '#4176E6', brand: '#0F1115' }),
    dark: Object.freeze({ background: '#151517', accent: '#7AAAFF', brand: '#F9FAFB' }),
  });
  const PALETTE_IDS = Object.freeze([
    'default',
    'gilded',
    'silver',
    'cinnabar',
    'jade',
    'ocean',
    'amethyst',
    'custom',
  ]);

  // Each curated scheme has a light and a dark table. The table lists page,
  // primary surface, accent, and primary ink; supporting colors are derived
  // below. Named dark values stay unchanged; light values use the same hue
  // family with contrast-checked text and control colors.
  const CURATED_SPECS = Object.freeze([
    // Gilded keeps the black-gold top-stage anchors of the former skin theme.
    // The other five are original presets built from the same seed structure.
    {
      id: 'gilded',
      light: { page: '#FBF6E9', surface: '#F5ECDA', surface2: '#EBDFC7', ink: '#241B10', secondary: '#5E4C30', accent: '#8C6210', accentSoft: '#6F4C08', onAccent: '#FFFFFF', tertiaryMix: 0.1 },
      dark: { page: '#111111', surface: '#1E1B19', surface2: '#29231E', ink: '#F4F1E8', secondary: '#B8B4A9', accent: '#C19A49', accentSoft: '#D5B56E', onAccent: '#171816' },
    },
    {
      id: 'silver',
      light: { page: '#F4F6FB', surface: '#E9EDF5', surface2: '#DCE2EE', ink: '#121721', secondary: '#465268', accent: '#3F6BA8', accentSoft: '#31578F', onAccent: '#FFFFFF', tertiaryMix: 0.1 },
      dark: { page: '#101216', surface: '#1B1F27', surface2: '#262C36', ink: '#F2F4F8', secondary: '#B2BAC8', accent: '#8FB4E8', accentSoft: '#B9D2F5', onAccent: '#171816', tertiaryMix: 0.22 },
    },
    {
      id: 'jade',
      light: { page: '#F1F8F4', surface: '#E3EFE8', surface2: '#D3E5DA', ink: '#112019', secondary: '#40574B', accent: '#1F7357', accentSoft: '#185F47', onAccent: '#FFFFFF', tertiaryMix: 0.1 },
      dark: { page: '#0F1513', surface: '#18211E', surface2: '#21302A', ink: '#F0F5F1', secondary: '#B1C2B8', accent: '#5EC9A4', accentSoft: '#8BDFC1', onAccent: '#171816', tertiaryMix: 0.22 },
    },
    {
      id: 'cinnabar',
      light: { page: '#FFF5F0', surface: '#FAE8E0', surface2: '#F3D8CD', ink: '#2A1711', secondary: '#684A41', accent: '#A94535', accentSoft: '#8D3628', onAccent: '#FFFFFF', tertiaryMix: 0.1 },
      dark: { page: '#161110', surface: '#211918', surface2: '#2D2220', ink: '#F8F0EB', secondary: '#CDB8B1', accent: '#EE917F', accentSoft: '#F5B5A8', onAccent: '#171816', tertiaryMix: 0.22 },
    },
    {
      id: 'amethyst',
      light: { page: '#F8F4FF', surface: '#EEE7FA', surface2: '#E2D7F3', ink: '#1D1729', secondary: '#514665', accent: '#7352B4', accentSoft: '#5F409F', onAccent: '#FFFFFF', tertiaryMix: 0.1 },
      dark: { page: '#121018', surface: '#1C1825', surface2: '#292235', ink: '#F4F0FB', secondary: '#C1B7D0', accent: '#B59BF5', accentSoft: '#D1BEFB', onAccent: '#171816', tertiaryMix: 0.22 },
    },
    {
      id: 'ocean',
      light: { page: '#F2F8FD', surface: '#E6F0F9', surface2: '#D8E7F5', ink: '#101D2B', secondary: '#405469', accent: '#1B6D9D', accentSoft: '#185F8C', onAccent: '#FFFFFF', tertiaryMix: 0.1 },
      dark: { page: '#0F141B', surface: '#171F2B', surface2: '#202D3E', ink: '#F0F4F9', secondary: '#B0C0D2', accent: '#67C7ED', accentSoft: '#93D8F3', onAccent: '#171816', tertiaryMix: 0.22 },
    },
  ]);

  function normalizeHex(value) {
    if (typeof value !== 'string') return null;
    let candidate = value.trim();
    if (!candidate.startsWith('#')) candidate = `#${candidate}`;
    return HEX_COLOR.test(candidate) ? candidate.toUpperCase() : null;
  }

  function assertColorScheme(scheme) {
    if (!COLOR_SCHEMES.includes(scheme)) throw new TypeError(`Unknown color scheme: ${String(scheme)}`);
  }

  function parseHex(value) {
    const hex = normalizeHex(value);
    if (hex === null) throw new TypeError(`Invalid solid color: ${String(value)}`);
    return [
      Number.parseInt(hex.slice(1, 3), 16),
      Number.parseInt(hex.slice(3, 5), 16),
      Number.parseInt(hex.slice(5, 7), 16),
    ];
  }

  function toHex(red, green, blue) {
    return `#${[red, green, blue]
      .map((channel) => Math.max(0, Math.min(255, Math.round(channel))).toString(16).padStart(2, '0'))
      .join('')}`.toUpperCase();
  }

  function mixHex(from, to, amount) {
    const a = parseHex(from);
    const b = parseHex(to);
    return toHex(
      a[0] + (b[0] - a[0]) * amount,
      a[1] + (b[1] - a[1]) * amount,
      a[2] + (b[2] - a[2]) * amount,
    );
  }

  function withAlpha(hex, alpha) {
    const [red, green, blue] = parseHex(hex);
    return `rgba(${red}, ${green}, ${blue}, ${Number(alpha.toFixed(4))})`;
  }

  function luminance(value) {
    const channels = parseHex(value).map((channel) => {
      const unit = channel / 255;
      return unit <= 0.03928 ? unit / 12.92 : ((unit + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2];
  }

  function contrastRatio(first, second) {
    const a = luminance(first);
    const b = luminance(second);
    return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
  }

  // Relative contrast of Harness's native opaque control fills. Tinted
  // palettes keep those relationships as opaque derived tones.
  const NATIVE_SELECTION_CONTRAST = Object.freeze({
    ghostFill: Object.freeze({
      light: contrastRatio('#EBEEF2', '#FFFFFF'),
      dark: contrastRatio('#43454A', '#2C2C2E'),
    }),
    ghostHover: Object.freeze({
      light: contrastRatio('#E9ECF2', '#EBEEF2'),
      dark: contrastRatio('#61666B', '#43454A'),
    }),
    ghostBorder: Object.freeze({
      light: contrastRatio('#979DA6', '#EBEEF2'),
      dark: contrastRatio('#81858C', '#43454A'),
    }),
    hoverSolid: Object.freeze({
      light: contrastRatio('#F1F3F5', '#FFFFFF'),
      dark: contrastRatio('#353638', '#2C2C2E'),
    }),
    floatingHover: Object.freeze({
      light: contrastRatio('#F1F3F5', '#FFFFFF'),
      dark: contrastRatio('#353638', '#2C2C2E'),
    }),
    multiSelect: Object.freeze({
      light: contrastRatio('#F5F6F7', '#FFFFFF'),
      dark: contrastRatio('#212123', '#2C2C2E'),
    }),
    codeSegmentSelected: Object.freeze({
      light: contrastRatio('#FFFFFF', '#F1F3F5'),
      dark: contrastRatio('#353638', '#1B1B1C'),
    }),
    // Native light composer add control (#F5F6F7) on the white input, and
    // native dark selector (#353638) on the #2C2C2E input. Matching these
    // relative steps keeps the "+" control as quiet as Harness' own.
    composerAdd: Object.freeze({
      light: contrastRatio('#F5F6F7', '#FFFFFF'),
      dark: contrastRatio('#353638', '#2C2C2E'),
    }),
  });

  /** Mix toward the foreground until an opaque tone renders at the target contrast. */
  function mixToContrast(background, foreground, target) {
    if (contrastRatio(background, foreground) <= target) return foreground;
    let low = 0;
    let high = 1;
    for (let step = 0; step < 24; step += 1) {
      const mid = (low + high) / 2;
      if (contrastRatio(background, mixHex(background, foreground, mid)) < target) low = mid;
      else high = mid;
    }
    const seed = parseHex(mixHex(background, foreground, high));
    let best = toHex(seed[0], seed[1], seed[2]);
    let bestDelta = Math.abs(contrastRatio(background, best) - target);
    // Check neighboring 8-bit colors and keep the closest rendered contrast.
    for (const red of [seed[0] - 1, seed[0], seed[0] + 1]) {
      for (const green of [seed[1] - 1, seed[1], seed[1] + 1]) {
        for (const blue of [seed[2] - 1, seed[2], seed[2] + 1]) {
          const candidate = toHex(red, green, blue);
          const delta = Math.abs(contrastRatio(background, candidate) - target);
          if (delta < bestDelta) {
            best = candidate;
            bestDelta = delta;
          }
        }
      }
    }
    return best;
  }

  function foregroundFor(background) {
    return contrastRatio(background, DARK_FOREGROUND) >= contrastRatio(background, LIGHT_FOREGROUND)
      ? DARK_FOREGROUND
      : LIGHT_FOREGROUND;
  }

  /**
   * Pick a solid foreground that reaches the text contrast target. The soft
   * brand tones are preferred; only a borderline accent moves toward pure
   * black or white, and only as far as needed.
   */
  function accessibleForeground(background) {
    const preferred = foregroundFor(background);
    if (contrastRatio(background, preferred) >= MIN_TEXT_CONTRAST) return preferred;
    const extreme = preferred === DARK_FOREGROUND ? '#000000' : '#FFFFFF';
    for (let step = 1; step <= 20; step += 1) {
      const candidate = mixHex(preferred, extreme, step / 20);
      if (contrastRatio(background, candidate) >= MIN_TEXT_CONTRAST) return candidate;
    }
    return contrastRatio(background, extreme) > contrastRatio(background, preferred) ? extreme : preferred;
  }

  /** Build a solid accent-colored text tone readable on the given surface. */
  function readableAccent(background, accent, fallback) {
    if (contrastRatio(background, accent) >= MIN_TEXT_CONTRAST) return accent;
    for (let step = 1; step <= 20; step += 1) {
      const candidate = mixHex(accent, fallback, step / 20);
      if (contrastRatio(background, candidate) >= MIN_TEXT_CONTRAST) return candidate;
    }
    return contrastRatio(background, fallback) > contrastRatio(background, accent) ? fallback : accent;
  }

  /**
   * Move a supporting tone toward its background while it remains readable on
   * the raised surface. Custom palettes can therefore dim captions without
   * pushing them below the text contrast target.
   */
  function readableTone(from, background, raised, maximum) {
    if (contrastRatio(raised, from) < MIN_TEXT_CONTRAST) return from;
    let result = from;
    for (let step = 1; step <= Math.round(maximum * 100); step += 1) {
      const candidate = mixHex(from, background, step / 100);
      if (contrastRatio(raised, candidate) < MIN_TEXT_CONTRAST) break;
      result = candidate;
    }
    return result;
  }

  function makeCuratedPalette(spec) {
    const page = normalizeHex(spec.page);
    const surface = normalizeHex(spec.surface);
    const surface2 = normalizeHex(spec.surface2);
    const ink = normalizeHex(spec.ink);
    const secondary = normalizeHex(spec.secondary);
    const accent = normalizeHex(spec.accent);
    const accentSoft = normalizeHex(spec.accentSoft);
    if (accent === null || accentSoft === null) throw new TypeError('Palette colors must be solid #RRGGBB values');
    const surface3 = mixHex(surface2, ink, 0.08);
    const surface4 = mixHex(surface3, ink, 0.08);
    const light = luminance(page) > luminance(ink);
    const mode = light ? 'light' : 'dark';
    const hover = withAlpha(ink, INTERACTION_HOVER_ALPHA[mode]);
    const active = withAlpha(ink, INTERACTION_ACTIVE_ALPHA[mode]);
    const hoverAccent = withAlpha(ink, INTERACTION_HOVER_ACCENT_ALPHA[mode]);
    const appearanceSelected = mixHex(surface3, ink, APPEARANCE_SELECTED_MIX[mode]);
    const settingsNavActive = mixHex(surface2, ink, SETTINGS_NAV_ACTIVE_MIX[mode]);
    const elevated = light ? mixHex(page, '#FFFFFF', 0.45) : mixHex(surface4, ink, 0.04);
    const floating = light ? elevated : surface2;
    const floatingHover = mixToContrast(floating, ink, NATIVE_SELECTION_CONTRAST.floatingHover[mode]);
    const ghostActiveFill = mixToContrast(surface2, ink, NATIVE_SELECTION_CONTRAST.ghostFill[mode]);
    const ghostActiveHover = mixToContrast(ghostActiveFill, ink, NATIVE_SELECTION_CONTRAST.ghostHover[mode]);
    const ghostActiveBorder = mixToContrast(ghostActiveFill, ink, NATIVE_SELECTION_CONTRAST.ghostBorder[mode]);
    const hoverSolid = mixToContrast(surface2, ink, NATIVE_SELECTION_CONTRAST.hoverSolid[mode]);
    const multiSelect = mixToContrast(
      surface2,
      light ? ink : page,
      NATIVE_SELECTION_CONTRAST.multiSelect[mode],
    );
    const codeSegmentSelected = light
      ? mixToContrast(surface, '#FFFFFF', NATIVE_SELECTION_CONTRAST.codeSegmentSelected[mode])
      : mixToContrast(surface, ink, NATIVE_SELECTION_CONTRAST.codeSegmentSelected[mode]);
    const borders = Object.freeze(Object.fromEntries(
      Object.entries(NATIVE_BORDER_ALPHA[mode]).map(([level, alpha]) => [level, withAlpha(ink, alpha)]),
    ));
    return Object.freeze({
      page,
      surface,
      surface2,
      ink,
      secondary,
      accent,
      accentSoft,
      onAccent: normalizeHex(spec.onAccent),
      brand: accent,
      brandText: normalizeHex(spec.onAccent),
      brandSoft: accentSoft,
      brandHover: accentSoft,
      onInk: accessibleForeground(ink),
      sidebar: mixHex(page, surface2, 0.25),
      tertiary: mixHex(secondary, page, spec.tertiaryMix ?? 0.28),
      borders,
      appearanceSelected,
      settingsNavActive,
      hover,
      active,
      hoverAccent,
      ghostActiveFill,
      ghostActiveHover,
      ghostActiveBorder,
      hoverSolid,
      multiSelect,
      codeSegmentSelected,
      elevated,
      floating,
      floatingHover,
      surface3,
      surface4,
      accentText: readableAccent(surface, accent, ink),
      accentHover: mixHex(accent, ink, 0.13),
      accentTint: mixHex(page, accent, 0.16),
      accentTintStrong: mixHex(surface, accent, 0.28),
      inverseAccent: readableAccent(INVERSE_BACKDROP, accent, LIGHT_FOREGROUND),
    });
  }

  const PALETTES = Object.freeze(Object.fromEntries(CURATED_SPECS.map((spec) => [spec.id, Object.freeze({
    light: makeCuratedPalette(spec.light),
    dark: makeCuratedPalette(spec.dark),
  })])));

  function normalizeColorSet(value) {
    if (value === null || typeof value !== 'object') return null;
    const colors = {};
    for (const role of CUSTOM_ROLES) {
      const color = normalizeHex(value[role]);
      if (color === null) return null;
      colors[role] = color;
    }
    return Object.freeze(colors);
  }

  /**
   * Read persisted custom colors. Records from earlier versions may only have
   * background and accent (or the older four-role shape); their missing badge
   * color is filled with the monochrome default for that background.
   */
  function normalizeStoredColors(value) {
    if (value === null || typeof value !== 'object') return null;
    const background = normalizeHex(value.background);
    const accent = normalizeHex(value.accent);
    if (background === null || accent === null) return null;
    const brand = normalizeHex(value.brand) ?? accessibleForeground(background);
    return Object.freeze({ background, accent, brand });
  }

  /**
   * Expand the editable custom roles into the complete palette.
   * The text tone follows the background's contrast direction, and every
   * surface is a small step from the background toward that text tone. The
   * same formulas therefore work for dark and light custom schemes.
   */
  function buildCustomPalette(colors, brandFollowsAccent = false) {
    const normalized = normalizeColorSet(colors);
    if (normalized === null) throw new TypeError(CUSTOM_COLOR_ERROR);
    const background = normalized.background;
    const accent = normalized.accent;
    const text = accessibleForeground(background);
    const accentSoft = mixHex(accent, text, 0.22);
    const onAccent = accessibleForeground(accent);
    const brand = brandFollowsAccent === true ? accent : normalized.brand;
    const brandText = brand === accent ? onAccent : accessibleForeground(brand);
    const brandSoft = brand === accent ? accentSoft : mixHex(brand, text, 0.22);
    let brandHover = brand === accent ? accentSoft : brandSoft;
    // A separately chosen brand color can be arbitrarily close to text or
    // background. Keep the send button's hover fill readable with brandText;
    // if the soft step would not be, fall back to the already-checked brand.
    if (contrastRatio(brandHover, brandText) < MIN_TEXT_CONTRAST) brandHover = brand;
    const surface = mixHex(background, text, 0.05);
    const surface2 = mixHex(surface, text, 0.07);
    const surface3 = mixHex(surface2, text, 0.08);
    const surface4 = mixHex(surface3, text, 0.08);
    const light = luminance(background) > luminance(text);
    const mode = light ? 'light' : 'dark';
    const hover = withAlpha(text, INTERACTION_HOVER_ALPHA[mode]);
    const active = withAlpha(text, INTERACTION_ACTIVE_ALPHA[mode]);
    const hoverAccent = withAlpha(text, INTERACTION_HOVER_ACCENT_ALPHA[mode]);
    const appearanceSelected = mixHex(surface3, text, APPEARANCE_SELECTED_MIX[mode]);
    const settingsNavActive = mixHex(surface2, text, SETTINGS_NAV_ACTIVE_MIX[mode]);
    const elevated = light ? mixHex(background, '#FFFFFF', 0.45) : mixHex(surface4, text, 0.04);
    const floating = light ? elevated : surface2;
    const floatingHover = mixToContrast(floating, text, NATIVE_SELECTION_CONTRAST.floatingHover[mode]);
    const ghostActiveFill = mixToContrast(surface2, text, NATIVE_SELECTION_CONTRAST.ghostFill[mode]);
    const ghostActiveHover = mixToContrast(ghostActiveFill, text, NATIVE_SELECTION_CONTRAST.ghostHover[mode]);
    const ghostActiveBorder = mixToContrast(ghostActiveFill, text, NATIVE_SELECTION_CONTRAST.ghostBorder[mode]);
    const hoverSolid = mixToContrast(surface2, text, NATIVE_SELECTION_CONTRAST.hoverSolid[mode]);
    const multiSelect = mixToContrast(
      surface2,
      light ? text : background,
      NATIVE_SELECTION_CONTRAST.multiSelect[mode],
    );
    const codeSegmentSelected = light
      ? mixToContrast(surface, '#FFFFFF', NATIVE_SELECTION_CONTRAST.codeSegmentSelected[mode])
      : mixToContrast(surface, text, NATIVE_SELECTION_CONTRAST.codeSegmentSelected[mode]);
    const borders = Object.freeze(Object.fromEntries(
      Object.entries(NATIVE_BORDER_ALPHA[mode]).map(([level, alpha]) => [level, withAlpha(text, alpha)]),
    ));
    const secondary = mixHex(text, background, 0.22);
    const accentText = readableAccent(surface, accent, text);
    return Object.freeze({
      page: background,
      surface,
      surface2,
      ink: text,
      secondary,
      tertiary: readableTone(secondary, background, surface2, 0.28),
      sidebar: mixHex(background, surface, 0.55),
      borders,
      appearanceSelected,
      settingsNavActive,
      hover,
      active,
      hoverAccent,
      ghostActiveFill,
      ghostActiveHover,
      ghostActiveBorder,
      hoverSolid,
      multiSelect,
      codeSegmentSelected,
      elevated,
      floating,
      floatingHover,
      surface3,
      surface4,
      accent,
      accentSoft,
      accentHover: mixHex(accent, text, 0.16),
      onAccent,
      onInk: accessibleForeground(text),
      accentText,
      accentTint: mixHex(background, accent, 0.16),
      accentTintStrong: mixHex(surface, accent, 0.28),
      inverseAccent: readableAccent(INVERSE_BACKDROP, accent, LIGHT_FOREGROUND),
      brand,
      brandText,
      brandSoft,
      brandHover,
    });
  }

  /**
   * Colors worn by the editable brand identity role. The HARNESS wordmark,
   * model name and capsule, preview badge, and composer send button all share
   * this one palette color (or its checked supporting tone), independent of
   * general accent colors once the user unlocks them.
   */
  function buildIdentityTokens(palette) {
    const light = luminance(palette.page) > luminance(palette.ink);
    const composerBackground = light ? palette.page : palette.surface;
    const brandSoft = palette.brandSoft ?? palette.accentSoft;
    const brandHover = palette.brandHover ?? palette.accentSoft;
    const brandText = palette.brandText ?? accessibleForeground(palette.brand);
    // Native Tag content mixes 10% of its color into its real composer surface.
    const modelBadgeSurface = mixHex(composerBackground, palette.brand, 0.10);
    return {
      [BADGE_BG_TOKEN]: palette.brand,
      [BADGE_FG_TOKEN]: brandText,
      [MODEL_BADGE_FG_TOKEN]: readableAccent(modelBadgeSurface, brandSoft, palette.ink),
      [MODEL_NAME_FG_TOKEN]: readableAccent(composerBackground, brandSoft, palette.ink),
      [PREVIEW_BADGE_BG_TOKEN]: palette.brand,
      [PREVIEW_BADGE_FG_TOKEN]: brandText,
      [SEND_BG_TOKEN]: palette.brand,
      [SEND_HOVER_TOKEN]: brandHover,
      [SEND_FG_TOKEN]: brandText,
    };
  }

  /**
   * Color-only overrides. Palette fills and text are opaque #RRGGBB; borders
   * and interaction overlays keep native translucency so they adapt to the
   * surface beneath them. No background-image, mask, opacity, filter,
   * animation, or layout property is emitted.
   */
  function buildTokens(palette) {
    const light = luminance(palette.page) > luminance(palette.ink);
    const mode = light ? 'light' : 'dark';
    // In light mode the composer joins the conversation page like native white
    // on white; dark mode keeps the native raised input surface. Only the
    // composer consumes this role, so other input-major cards stay unchanged.
    const composerBackground = light ? palette.page : palette.surface;
    // Keep the composer "+" control at Harness' native relative contrast
    // instead of inheriting the heavier generic selector surface.
    const composerAddBackground = mixToContrast(
      composerBackground,
      palette.ink,
      NATIVE_SELECTION_CONTRAST.composerAdd[mode],
    );
    return {
      '--dsw-alias-bg-base': palette.page,
      '--dsw-alias-bg-overlay': palette.surface2,
      '--dsw-alias-bg-document-selection': palette.accentTintStrong,
      '--dsw-alias-bg-document-preview': palette.surface,
      '--dsw-alias-bg-layer-1': palette.surface,
      '--dsw-alias-bg-layer-2': palette.surface2,
      '--dsw-alias-bg-layer-3': palette.surface3,
      '--dsw-specific-sidebar-fill': palette.sidebar,
      '--dsw-alias-card-fill': palette.surface,
      '--dsw-alias-card-fill-hover': palette.surface2,
      '--dsw-alias-label-primary': palette.ink,
      '--dsw-alias-label-primary-dimmed': palette.ink,
      '--dsw-alias-label-primary-foreground': palette.onAccent,
      '--dsw-alias-label-primary-inverted': palette.onInk,
      '--dsw-alias-label-primary-bluish': palette.ink,
      '--dsw-alias-label-secondary': palette.secondary,
      '--dsw-alias-label-tertiary': palette.tertiary,
      '--dsw-alias-label-caption': palette.tertiary,
      '--dsw-alias-label-document-preview': palette.secondary,
      '--dsw-alias-label-on-color': palette.onAccent,
      '--dsw-alias-label-deep-diving': palette.accentText,
      '--dsw-alias-label-deep-diving-shimmer': palette.accentSoft,
      '--dsw-static-deepseek-500': palette.accent,
      '--dsw-static-deepseek-200': palette.accentSoft,
      '--dsw-alias-link': palette.accentText,
      '--dsw-alias-border-l1': palette.borders.l1,
      '--dsw-alias-border-l2': palette.borders.l2,
      '--dsw-alias-border-l2-darkmode-thin': palette.borders.l2Thin,
      // Structural dividers (conversation headers, dialog footers) use l3.
      // Keep its step from the page as quiet as the native default rather
      // than reusing the stronger edge intended for raised controls.
      '--dsw-alias-border-l3': palette.borders.l3,
      '--dsw-alias-border-l4': palette.borders.l4,
      '--dsw-alias-button-primary-fill': palette.accent,
      '--dsw-alias-button-primary-hover': palette.accentHover,
      '--dsw-alias-button-info-fill': palette.accent,
      '--dsw-alias-button-info-hover': palette.accentSoft,
      '--dsw-alias-button-contrast-fill': palette.ink,
      '--dsw-alias-button-ghost-active-fill': palette.ghostActiveFill,
      '--dsw-alias-button-ghost-active-hover': palette.ghostActiveHover,
      '--dsw-alias-button-ghost-active-border': palette.ghostActiveBorder,
      '--dsw-alias-state-business-primary': palette.accent,
      '--dsw-alias-state-business-tertiary': palette.accentTint,
      '--dsw-alias-interactive-bg-hover': palette.hover,
      '--dsw-alias-interactive-bg-active': palette.active,
      '--dsw-alias-interactive-bg-hover-solid': palette.hoverSolid,
      '--dsw-alias-interactive-bg-hover-accent': palette.hoverAccent,
      '--dsw-alias-toast-action': palette.inverseAccent,
      '--dsw-alias-trajectory-accent': palette.accent,
      '--dsw-alias-button-elevated-fill': palette.elevated,
      '--dsw-alias-button-floating-fill': palette.floating,
      '--dsw-alias-button-floating-hover': palette.floatingHover,
      '--dsw-specific-bubble': palette.surface2,
      '--dsw-specific-bubble-highlight': palette.accentTint,
      '--dsw-specific-input-major': palette.surface,
      '--dsw-specific-menu': palette.surface2,
      '--dsw-specific-selector': palette.surface3,
      '--dsw-specific-sidebar-nav-item-active-accent': palette.accentTint,
      '--dsw-specific-sidebar-right-flash': palette.accent,
      '--dsw-menu-surface-fill': palette.surface2,
      '--dsw-alias-menu-icon': palette.secondary,
      '--dsw-alias-menu-group-header-fill': palette.surface2,
      '--dsw-alias-markdown-citation': palette.surface2,
      '--dsw-alias-markdown-code-block-banner': palette.surface,
      '--dsw-alias-markdown-code-block': palette.surface,
      '--dsw-alias-markdown-code-segment-selected': palette.codeSegmentSelected,
      '--dsw-alias-markdown-code-segment-unselected': palette.surface,
      '--dsw-alias-markdown-inline-code': palette.surface2,
      '--dsw-alias-markdown-placeholder': palette.surface,
      '--dsw-alias-markdown-tag': palette.surface2,
      '--dsw-alias-brand-primary-new-colorprimary-new-color': palette.accent,
      '--dsw-alias-brand-primary': palette.accent,
      '--dsw-alias-brand-text': palette.accentSoft,
      ...buildIdentityTokens(palette),
      [COMPOSER_BG_TOKEN]: composerBackground,
      [COMPOSER_ADD_BG_TOKEN]: composerAddBackground,
      '--dsw-alias-bg-module-platform': palette.surface3,
      '--dsw-alias-appearance-selected-fill': palette.appearanceSelected,
      '--dsw-alias-bg-multi-select': palette.multiSelect,
      '--dsw-specific-sidebar-nav-item-active': palette.settingsNavActive,
    };
  }

  const CURATED_TOKENS = Object.freeze(Object.fromEntries(CURATED_SPECS.map((spec) => [spec.id, Object.freeze({
    light: Object.freeze(buildTokens(PALETTES[spec.id].light)),
    dark: Object.freeze(buildTokens(PALETTES[spec.id].dark)),
  })])));

  function toModeOverrides(tokens) {
    return Object.fromEntries(Object.entries(tokens).map(([name, value]) => [name, { light: value, dark: value }]));
  }

  function toPairedOverrides(lightTokens, darkTokens) {
    return Object.fromEntries(Object.keys(lightTokens).map((name) => [name, {
      light: lightTokens[name],
      dark: darkTokens[name],
    }]));
  }

  /**
   * Resolve custom colors into the token layer they should paint. A custom
   * scheme that matches Harness' native background and accent keeps native
   * surfaces and only overrides the editable brand identity colors. A scheme
   * matching a built-in variant reuses its complete table and substitutes the
   * custom brand identity. The brand color remains independently selectable.
   */
  function resolveCustomTokens(colors, brandFollowsAccent, scheme) {
    assertColorScheme(scheme);
    const normalized = normalizeColorSet(colors);
    if (normalized === null) throw new TypeError(CUSTOM_COLOR_ERROR);
    const palette = buildCustomPalette(normalized, brandFollowsAccent === true);
    const identity = buildIdentityTokens(palette);
    const native = NATIVE_COLORS[scheme];
    if (normalized.background === native.background && normalized.accent === native.accent) {
      return palette.brand === native.brand
        ? Object.freeze({})
        : Object.freeze(identity);
    }
    for (const spec of CURATED_SPECS) {
      const palette = PALETTES[spec.id][scheme];
      if (palette.page !== normalized.background || palette.accent !== normalized.accent) continue;
      return Object.freeze({
        ...CURATED_TOKENS[spec.id][scheme],
        ...identity,
      });
    }
    return Object.freeze(buildTokens(palette));
  }

  function makeDefaultVariant(scheme) {
    return { touched: false, colors: { ...NATIVE_COLORS[scheme] }, brandFollowsAccent: false };
  }

  function freezeCustomVariant(variant) {
    return Object.freeze({
      touched: variant.touched === true,
      colors: Object.freeze({ ...variant.colors }),
      brandFollowsAccent: variant.brandFollowsAccent === true,
    });
  }

  function freezeSettings(settings) {
    return Object.freeze({
      palette: settings.palette,
      custom: Object.freeze({
        light: freezeCustomVariant(settings.custom.light),
        dark: freezeCustomVariant(settings.custom.dark),
      }),
    });
  }

  const DEFAULT_SETTINGS = freezeSettings({
    palette: 'default',
    custom: { light: makeDefaultVariant('light'), dark: makeDefaultVariant('dark') },
  });

  function readSettings(storage) {
    if (storage === null) return DEFAULT_SETTINGS;
    let raw = null;
    try {
      raw = storage.getItem(STORAGE_KEY);
      if (raw === null) raw = storage.getItem(LEGACY_STORAGE_KEY);
    } catch {
      return DEFAULT_SETTINGS;
    }
    if (raw === null) return DEFAULT_SETTINGS;
    try {
      const parsed = JSON.parse(raw);
      if (parsed === null || typeof parsed !== 'object') return DEFAULT_SETTINGS;
      const palette = PALETTE_IDS.includes(parsed.palette) ? parsed.palette : 'default';
      const custom = {};
      for (const scheme of COLOR_SCHEMES) {
        const candidate = parsed.custom && typeof parsed.custom === 'object' ? parsed.custom[scheme] : null;
        const touched = candidate !== null && typeof candidate === 'object' && candidate.touched === true;
        const colors = touched ? normalizeStoredColors(candidate.colors) : null;
        custom[scheme] = colors === null
          ? makeDefaultVariant(scheme)
          : { touched: true, colors, brandFollowsAccent: candidate.brandFollowsAccent === true };
      }
      return freezeSettings({ palette, custom });
    } catch {
      return DEFAULT_SETTINGS;
    }
  }

  function serializableSettings(settings) {
    return {
      version: 1,
      palette: settings.palette,
      custom: {
        light: {
          touched: settings.custom.light.touched,
          colors: { ...settings.custom.light.colors },
          brandFollowsAccent: settings.custom.light.brandFollowsAccent,
        },
        dark: {
          touched: settings.custom.dark.touched,
          colors: { ...settings.custom.dark.colors },
          brandFollowsAccent: settings.custom.dark.brandFollowsAccent,
        },
      },
    };
  }

  /** Build the portable custom-palette file without any machine-local state. */
  function createPaletteExport(settings) {
    if (settings.palette !== 'custom') throw new TypeError('Only custom palettes can be exported');
    const snapshot = serializableSettings(settings);
    const custom = snapshot.custom;
    for (const scheme of COLOR_SCHEMES) {
      const variant = custom[scheme];
      if (variant.touched && variant.brandFollowsAccent) {
        variant.colors.brand = variant.colors.accent;
      }
    }
    return {
      format: PALETTE_EXPORT_FORMAT,
      version: PALETTE_EXPORT_VERSION,
      plugin: PACKAGE_ID,
      // Keep the field for format compatibility; color files only carry custom data.
      palette: 'custom',
      custom,
    };
  }

  /** Validate an exported palette file and normalize both custom mode variants. */
  function parsePaletteExport(value) {
    if (value === null || typeof value !== 'object' || Array.isArray(value)) {
      throw new TypeError('Invalid palette export');
    }
    const legacyCustom = value.format === LEGACY_CUSTOM_EXPORT_FORMAT;
    const legacyFormat = legacyCustom || value.format === LEGACY_PALETTE_EXPORT_FORMAT;
    const knownPlugin = value.plugin === PACKAGE_ID || LEGACY_PACKAGE_IDS.includes(value.plugin);
    if ((!legacyFormat && value.format !== PALETTE_EXPORT_FORMAT)
      || value.version !== PALETTE_EXPORT_VERSION
      || !knownPlugin) {
      throw new TypeError('Unsupported palette export');
    }
    const palette = legacyCustom ? 'custom' : value.palette;
    if (palette !== 'custom') {
      throw new TypeError('Only custom palette exports are supported');
    }
    const source = value.custom;
    if (source === null || typeof source !== 'object' || Array.isArray(source)) {
      throw new TypeError('Missing custom palette data');
    }
    const custom = {};
    for (const scheme of COLOR_SCHEMES) {
      const candidate = source[scheme];
      if (candidate === null || typeof candidate !== 'object' || Array.isArray(candidate)
        || typeof candidate.touched !== 'boolean') {
        throw new TypeError(`Invalid ${scheme} custom palette in export`);
      }
      if (!candidate.touched) {
        custom[scheme] = makeDefaultVariant(scheme);
        continue;
      }
      const colors = normalizeColorSet(candidate.colors);
      if (colors === null) throw new TypeError(`Invalid ${scheme} custom colors`);
      const brandFollowsAccent = candidate.brandFollowsAccent === true;
      custom[scheme] = {
        touched: true,
        colors: brandFollowsAccent ? { ...colors, brand: colors.accent } : colors,
        brandFollowsAccent,
      };
    }
    return freezeSettings({ palette: 'custom', custom });
  }

  function customDraftMatchesApplied(colors, brandFollowsAccent, applied, appliedBrandFollowsAccent) {
    const normalized = normalizeColorSet(colors);
    return normalized !== null
      && CUSTOM_ROLES.every((role) => normalized[role] === applied[role])
      && brandFollowsAccent === appliedBrandFollowsAccent;
  }

  function createSettingsStore() {
    let storage = null;
    try {
      storage = window.localStorage ?? null;
    } catch {
      storage = null;
    }
    let state = readSettings(storage);
    let disposed = false;
    const listeners = new Set();
    const notify = () => {
      for (const listener of [...listeners]) listener();
    };
    const onStorage = (event) => {
      if (disposed || (event.key !== null && event.key !== STORAGE_KEY && event.key !== LEGACY_STORAGE_KEY)) return;
      state = readSettings(storage);
      notify();
    };
    try {
      window.addEventListener('storage', onStorage);
    } catch {
      // Storage events are an optional multi-window convenience.
    }
    const commit = (next) => {
      if (storage === null) throw new Error('Local settings storage is unavailable');
      const frozen = freezeSettings(next);
      storage.setItem(STORAGE_KEY, JSON.stringify(serializableSettings(frozen)));
      state = frozen;
      notify();
    };
    const getSnapshot = () => state;
    const subscribe = (listener) => {
      if (disposed) return () => {};
      listeners.add(listener);
      return () => { listeners.delete(listener); };
    };
    const setPalette = (palette) => {
      if (disposed) throw new Error('The palette preference store is disposed');
      if (!PALETTE_IDS.includes(palette)) throw new TypeError(`Unknown palette: ${String(palette)}`);
      if (palette === state.palette) return;
      commit({ ...state, palette });
    };
    const saveCustomColors = (scheme, colors, brandFollowsAccent = false) => {
      if (disposed) throw new Error('The palette preference store is disposed');
      assertColorScheme(scheme);
      const normalized = normalizeColorSet(colors);
      if (normalized === null) throw new TypeError(CUSTOM_COLOR_ERROR);
      commit({
        ...state,
        palette: 'custom',
        custom: {
          ...state.custom,
          [scheme]: { touched: true, colors: normalized, brandFollowsAccent: brandFollowsAccent === true },
        },
      });
    };
    const resetCustom = (scheme) => {
      if (disposed) throw new Error('The palette preference store is disposed');
      assertColorScheme(scheme);
      commit({
        ...state,
        palette: 'custom',
        custom: { ...state.custom, [scheme]: makeDefaultVariant(scheme) },
      });
    };
    const importCustomPalette = (imported) => {
      if (disposed) throw new Error('The palette preference store is disposed');
      if (imported === null || typeof imported !== 'object' || imported.palette !== 'custom') {
        throw new TypeError('Invalid imported custom palette');
      }
      commit({ ...state, palette: 'custom', custom: imported.custom });
    };
    const dispose = () => {
      if (disposed) return;
      disposed = true;
      listeners.clear();
      try {
        window.removeEventListener('storage', onStorage);
      } catch {
        // Ignore an unavailable window during teardown.
      }
    };
    return { getSnapshot, subscribe, setPalette, saveCustomColors, resetCustom, importCustomPalette, dispose };
  }

  /**
   * Resolve the three visible colors for a palette card or read-only display:
   * background, accent, and the editable brand identity color actually in effect.
   * Custom drafts paint their live values; custom-untouched mirrors native.
   */
  function previewPalette(id, settings, nativeScheme, draftColors, draftBrandFollowsAccent = false) {
    if (id === 'custom') {
      if (draftColors !== null && draftColors !== undefined) {
        const colors = normalizeColorSet(draftColors);
        if (colors !== null) {
          return {
            background: colors.background,
            accent: colors.accent,
            brand: draftBrandFollowsAccent === true ? colors.accent : colors.brand,
          };
        }
      }
      const variant = settings.custom[nativeScheme];
      if (variant.touched) {
        return {
          background: variant.colors.background,
          accent: variant.colors.accent,
          brand: variant.brandFollowsAccent === true ? variant.colors.accent : variant.colors.brand,
        };
      }
      return NATIVE_COLORS[nativeScheme];
    }
    if (id === 'default') return NATIVE_COLORS[nativeScheme];
    const variants = PALETTES[id];
    if (variants !== undefined) {
      const palette = variants[nativeScheme];
      return { background: palette.page, accent: palette.accent, brand: palette.accent };
    }
    return NATIVE_COLORS[nativeScheme];
  }

  /**
   * Keeps the native palette and override layer in sync with the selected
   * option and with Harness light/dark/system changes.
   */
  function createPaletteController(ctx, store) {
    // Cap live-preview paint work at roughly 30fps while the native color
    // picker is being dragged. The latest draft is always what gets painted.
    const PREVIEW_MIN_WRITE_INTERVAL = 32;
    let disposed = false;
    let layerDisposer = null;
    let busy = false;
    let previewElement = null;
    let previewCss = '';
    let previewCancelFrame = null;
    let previewLastWriteAt = 0;
    let pendingPreview = null;
    let previewPainted = false;
    let previewBadgePaint = false;
    let committedBadgePaint = false;
    let layerSuspendedForPreview = false;
    let badgePaintActive = null;
    let nativeScheme = ctx.theme.getTheme().active.colorScheme === 'dark' ? 'dark' : 'light';
    const nativeListeners = new Set();
    const nativeView = {
      getSnapshot: () => nativeScheme,
      subscribe(listener) {
        if (disposed) return () => {};
        nativeListeners.add(listener);
        return () => { nativeListeners.delete(listener); };
      },
    };
    const setNativeScheme = (scheme) => {
      if (!COLOR_SCHEMES.includes(scheme)) return;
      if (scheme === nativeScheme) return;
      nativeScheme = scheme;
      for (const listener of [...nativeListeners]) listener();
    };
    const clearLayer = () => {
      if (layerDisposer === null) return;
      const removeLayer = layerDisposer;
      layerDisposer = null;
      removeLayer();
    };
    const applyBadgePaint = () => {
      const body = document.body;
      const active = committedBadgePaint || previewBadgePaint;
      if (badgePaintActive === active) return;
      badgePaintActive = active;
      if (body && typeof body.toggleAttribute === 'function') body.toggleAttribute('data-dsh-harness-palette', active);
    };
    const clearPreviewVisuals = () => {
      pendingPreview = null;
      if (previewCancelFrame !== null) {
        previewCancelFrame();
        previewCancelFrame = null;
      }
      if (previewElement !== null) {
        previewElement.remove();
        previewElement = null;
      }
      previewCss = '';
      previewLastWriteAt = 0;
      previewPainted = false;
      previewBadgePaint = false;
      layerSuspendedForPreview = false;
    };
    const suspendCommittedLayerForPreview = () => {
      if (layerDisposer === null) return;
      layerSuspendedForPreview = true;
      busy = true;
      try {
        clearLayer();
        committedBadgePaint = false;
      } finally {
        busy = false;
      }
    };
    const writePreview = () => {
      if (pendingPreview === null) return;
      // A preview must show the draft by itself, not on top of the committed
      // layer. This is essential when the draft matches native Harness colors
      // (zero or only two badge tokens), where a retained layer would leak.
      suspendCommittedLayerForPreview();
      // Derive only when a frame actually paints. Events skipped by the frame
      // budget then cost a single object assignment instead of a color build.
      const tokens = resolveCustomTokens(
        pendingPreview.colors,
        pendingPreview.brandFollowsAccent,
        pendingPreview.scheme,
      );
      const selector = pendingPreview.scheme === 'dark'
        ? 'body[data-ds-dark-theme]'
        : 'body:not([data-ds-dark-theme])';
      if (Object.keys(tokens).length === 0) {
        if (previewElement !== null) {
          previewElement.remove();
          previewElement = null;
        }
        previewCss = '';
        previewBadgePaint = false;
      } else {
        if (previewElement === null) {
          previewElement = document.createElement('style');
          previewElement.dataset.plugin = `${PACKAGE_ID}-preview`;
          document.head.append(previewElement);
        }
        // One rule replacement per painted frame is cheaper than many CSSOM
        // property writes and still lets the browser coalesce style invalidation.
        const css = `${selector} {\n${Object.entries(tokens)
          .map(([name, value]) => `  ${name}: ${value} !important;`)
          .join('\n')}\n}`;
        if (css !== previewCss) {
          previewCss = css;
          previewElement.textContent = css;
        }
        previewBadgePaint = Object.prototype.hasOwnProperty.call(tokens, BADGE_BG_TOKEN);
      }
      previewPainted = true;
      applyBadgePaint();
    };
    const schedulePreviewFrame = (callback) => {
      let fired = false;
      const run = () => {
        fired = true;
        callback();
      };
      let cancel = null;
      if (typeof window.requestAnimationFrame === 'function') {
        const id = window.requestAnimationFrame(run);
        cancel = () => {
          if (typeof window.cancelAnimationFrame === 'function') window.cancelAnimationFrame(id);
        };
      } else if (typeof window.setTimeout === 'function') {
        const id = window.setTimeout(run, 0);
        cancel = () => {
          if (typeof window.clearTimeout === 'function') window.clearTimeout(id);
        };
      } else {
        run();
        return null;
      }
      return fired ? null : cancel;
    };
    const previewNow = () => (
      window.performance !== null
      && typeof window.performance === 'object'
      && typeof window.performance.now === 'function'
    ) ? window.performance.now() : Date.now();
    const requestPreviewFrame = () => {
      if (previewCancelFrame !== null) return;
      const cancel = schedulePreviewFrame(() => {
        previewCancelFrame = null;
        if (pendingPreview === null) return;
        const now = previewNow();
        if (now - previewLastWriteAt < PREVIEW_MIN_WRITE_INTERVAL) {
          requestPreviewFrame();
          return;
        }
        previewLastWriteAt = now;
        writePreview();
      });
      if (cancel !== null) previewCancelFrame = cancel;
    };
    const showPreview = (scheme, colors, brandFollowsAccent = false) => {
      if (disposed) return;
      if (!COLOR_SCHEMES.includes(scheme)) return;
      const normalized = normalizeColorSet(colors);
      if (normalized === null) {
        cancelPreview();
        return;
      }
      const previous = pendingPreview;
      pendingPreview = {
        scheme,
        colors: normalized,
        brandFollowsAccent: brandFollowsAccent === true,
      };
      // Skip the frame entirely when the colors and badge mode are unchanged.
      if (
        previous !== null
        && previewPainted
        && previous.scheme === scheme
        && previous.brandFollowsAccent === pendingPreview.brandFollowsAccent
        && CUSTOM_ROLES.every((role) => previous.colors[role] === normalized[role])
      ) return;
      requestPreviewFrame();
    };
    const sync = () => {
      if (disposed || busy) return;
      busy = true;
      try {
        clearPreviewVisuals();
        const settings = store.getSnapshot();
        const scheme = ctx.theme.getTheme().active.colorScheme === 'dark' ? 'dark' : 'light';
        setNativeScheme(scheme);
        const curatedTokens = CURATED_TOKENS[settings.palette];
        if (curatedTokens !== undefined) {
          layerDisposer = ctx.theme.overrideTokens(PACKAGE_ID, toPairedOverrides(curatedTokens.light, curatedTokens.dark));
          committedBadgePaint = true;
          applyBadgePaint();
          return;
        }
        if (settings.palette !== 'custom' || settings.custom[scheme].touched !== true) {
          clearLayer();
          committedBadgePaint = false;
          applyBadgePaint();
          return;
        }
        const tokens = resolveCustomTokens(
          settings.custom[scheme].colors,
          settings.custom[scheme].brandFollowsAccent === true,
          scheme,
        );
        if (Object.keys(tokens).length === 0) {
          clearLayer();
          committedBadgePaint = false;
          applyBadgePaint();
          return;
        }
        layerDisposer = ctx.theme.overrideTokens(PACKAGE_ID, toModeOverrides(tokens));
        committedBadgePaint = Object.prototype.hasOwnProperty.call(tokens, BADGE_BG_TOKEN);
        applyBadgePaint();
      } finally {
        busy = false;
      }
    };
    const cancelPreview = () => {
      if (disposed) return;
      const restoreLayer = layerSuspendedForPreview;
      clearPreviewVisuals();
      applyBadgePaint();
      if (restoreLayer) sync();
    };
    const onThemeChange = () => {
      if (disposed || busy) return;
      const settings = store.getSnapshot();
      if (settings.palette === 'default' || PALETTES[settings.palette] !== undefined) {
        // Named schemes already carry both mode tables, and default has no
        // layer at all. Only the active mode needs to be reflected in the UI.
        const scheme = ctx.theme.getTheme().active.colorScheme === 'dark' ? 'dark' : 'light';
        setNativeScheme(scheme);
        return;
      }
      sync();
    };

    return {
      nativeView,
      preview: { show: showPreview, cancel: cancelPreview },
      start() {
        const unsubscribe = store.subscribe(sync);
        const offTheme = ctx.on('theme/change', onThemeChange);
        sync();
        return () => {
          if (disposed) return;
          disposed = true;
          busy = true;
          unsubscribe();
          offTheme();
          try {
            clearPreviewVisuals();
            clearLayer();
            committedBadgePaint = false;
            previewBadgePaint = false;
            applyBadgePaint();
            store.dispose();
          } finally {
            busy = false;
          }
          nativeListeners.clear();
        };
      },
    };
  }

  /**
   * Hand a generated file to a save UI. Desktop uses DSH's native save bridge
   * so a confirmed save returns its exact path; the web fallback starts a
   * normal browser download and cannot confirm a path.
   */
  async function saveBlob(blob, filename, mediaType) {
    const url = URL.createObjectURL(blob);
    let handedOff = false;
    try {
      const fileActions = window.dshDesktop && window.dshDesktop.fileActions;
      if (fileActions && typeof fileActions.save === 'function') {
        const result = await fileActions.save({
          url,
          name: filename,
          mediaType,
          mode: 'saveAs',
        });
        if (result && result.status === 'saved' && typeof result.path === 'string' && result.path.length > 0) {
          return { status: 'saved', path: result.path };
        }
        return { status: result && result.status === 'cancelled' ? 'cancelled' : 'finished' };
      }
      const anchor = document.createElement('a');
      anchor.href = url;
      anchor.download = filename;
      anchor.style.display = 'none';
      document.body.append(anchor);
      anchor.click();
      anchor.remove();
      handedOff = true;
      window.setTimeout(() => { URL.revokeObjectURL(url); }, 1000);
      return { status: 'requested' };
    } finally {
      if (!handedOff) URL.revokeObjectURL(url);
    }
  }

  /** Fetch the in-memory share archive and save it through the native bridge or browser. */
  async function saveShareArchive() {
    const response = await fetch(SHARE_URL, { credentials: 'same-origin', cache: 'no-store' });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return saveBlob(await response.blob(), SHARE_FILENAME, SHARE_MEDIA_TYPE);
  }

  const STYLES = `
    body[data-dsh-harness-palette] svg:has(> g[clip-path*="badge"]) > rect[width="52"] {
      fill: var(--dsh-harness-badge-bg, var(--dsw-alias-brand-primary)) !important;
    }
    body[data-dsh-harness-palette] svg > g[clip-path*="badge"] path {
      fill: var(--dsh-harness-badge-fg, var(--dsw-alias-label-on-color)) !important;
    }
    /* Model selector's numeric offer badge (for example the "1214" capsule):
       keep the host geometry and 10% mix ratio, but draw both tint and text
       from the editable brand identity role everywhere it appears, including
       the trigger and the portaled model menu's current-model row and option
       rows. [data-tone] excludes the sibling model-name span, whose class also
       contains the "_badge" substring. */
    body[data-dsh-harness-palette] button[class*="_trigger"][aria-haspopup="menu"] span[class*="_badgedName"] > span[data-tone],
    body[data-dsh-harness-palette] [data-model-menu] span[class*="_badgedName"] > span[data-tone] {
      background: color-mix(in srgb, var(--dsh-harness-badge-bg, var(--dsw-alias-state-business-primary)) 10%, transparent) !important;
      color: var(--dsh-harness-model-badge-fg, var(--dsw-alias-state-business-primary)) !important;
    }
    /* Model name: carry the editable brand identity color, but never let it
       leak to the badge or the effort caption. The native secondary color
       remains a defensive fallback only. */
    body[data-dsh-harness-palette] button[class*="_trigger"][aria-haspopup="menu"] span[class*="_triggerLabel"] > span[data-provider-id] {
      color: var(--dsh-harness-model-name-fg, var(--dsw-alias-label-secondary)) !important;
    }
    /* Empty-session preview badge: solid brand identity color plus its
       contrast-checked foreground in both modes, matching the reference
       skin's dark treatment without a separate light tint. Only two colors
       are scoped; the native tinted pair is a defensive fallback. */
    body[data-dsh-harness-palette] span[class*="_previewBadge"] {
      background: var(--dsh-harness-preview-badge-bg, var(--dsw-alias-state-business-tertiary)) !important;
      color: var(--dsh-harness-preview-badge-fg, var(--dsw-alias-label-primary-bluish)) !important;
    }
    /* Composer only: light input joins the conversation page depth; dark uses
       the existing raised surface. Other --dsw-specific-input-major cards are
       intentionally untouched. */
    body[data-dsh-harness-palette] [data-composer-card] {
      background-color: var(--dsh-harness-composer-bg, var(--dsw-specific-input-major)) !important;
    }
    /* Composer "+" control: reproduce the native light/dark relative weight,
       and restore the host hover step that the base color override would
       otherwise mask. No other selector surface is changed. */
    body[data-dsh-harness-palette] [data-composer-card] button[class*="_add"] {
      background-color: var(--dsh-harness-composer-add-bg, var(--dsw-specific-selector)) !important;
    }
    @media (hover: hover) {
      body[data-dsh-harness-palette] [data-composer-card] button[class*="_add"]:hover:not(:disabled) {
        background-color: var(--dsw-alias-interactive-bg-hover-solid) !important;
      }
    }
    /* Composer primary action (send/stop/continue): the fill, hover step and
       arrow all belong to the same editable brand identity role. Scoped to the
       composer primary button only; other info-fill controls keep the accent. */
    body[data-dsh-harness-palette] [data-composer-card] button[class*="_primary"] {
      background-color: var(--dsh-harness-send-bg, var(--dsw-alias-button-info-fill)) !important;
      color: var(--dsh-harness-send-fg, var(--dsw-alias-label-on-color)) !important;
    }
    @media (hover: hover) {
      body[data-dsh-harness-palette] [data-composer-card] button[class*="_primary"]:hover:not(:disabled) {
        background-color: var(--dsh-harness-send-hover, var(--dsw-alias-button-info-hover)) !important;
      }
    }
    .dsh-harness-palette-screen {
      box-sizing: border-box;
      width: 100%;
      height: 100%;
      overflow: auto;
      padding: 32px 40px 48px;
      background: var(--dsw-alias-bg-base);
      color: var(--dsw-alias-label-primary);
    }
    .dsh-harness-palette-screen-inner {
      width: 100%;
      max-width: 980px;
      margin: 0 auto;
    }
    .dsh-harness-palette-panel-icon {
      display: block;
      flex: none;
    }
    .dsh-harness-palette-no-settings {
      margin: 0;
      color: var(--dsw-alias-label-secondary);
      font-size: 13px;
      line-height: 20px;
    }
    .dsh-harness-palette-page {
      display: flex;
      flex-direction: column;
      gap: 24px;
      min-width: 0;
      color: var(--dsw-alias-label-primary);
    }
    .dsh-harness-palette-title {
      margin: 0;
      font-size: 18px;
      font-weight: 600;
      line-height: 26px;
    }
    .dsh-harness-palette-panel {
      display: flex;
      flex-direction: column;
      gap: 20px;
      min-width: 0;
      color: var(--dsw-alias-label-primary);
    }
    .dsh-harness-palette-intro,
    .dsh-harness-palette-hint,
    .dsh-harness-palette-error {
      margin: 0;
      color: var(--dsw-alias-label-secondary);
      font-size: 12px;
      line-height: 18px;
    }
    .dsh-harness-palette-intro { max-width: 680px; }
    .dsh-harness-palette-section {
      display: flex;
      flex-direction: column;
      gap: 12px;
      min-width: 0;
    }
    .dsh-harness-palette-section-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      min-width: 0;
    }
    .dsh-harness-palette-heading {
      margin: 0;
      font-size: 14px;
      font-weight: 500;
      line-height: 22px;
    }
    .dsh-harness-palette-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(164px, 1fr));
      gap: 12px;
    }
    .dsh-harness-palette-card {
      display: flex;
      flex-direction: column;
      align-items: stretch;
      gap: 9px;
      min-width: 0;
      min-height: 112px;
      padding: 13px;
      border: 1px solid var(--dsw-alias-border-l2);
      border-radius: 12px;
      background: var(--dsw-alias-bg-layer-1);
      color: var(--dsw-alias-label-primary);
      font: inherit;
      text-align: left;
      cursor: pointer;
      appearance: none;
    }
    .dsh-harness-palette-card:hover { background: var(--dsw-alias-interactive-bg-hover-solid); }
    .dsh-harness-palette-card[aria-pressed="true"] {
      border-color: var(--dsw-alias-state-business-primary);
      box-shadow: inset 0 0 0 1px var(--dsw-alias-state-business-primary);
    }
    .dsh-harness-palette-card:focus-visible,
    .dsh-harness-palette-apply:focus-visible,
    .dsh-harness-palette-secondary:focus-visible,
    .dsh-harness-palette-danger:focus-visible,
    .dsh-harness-palette-color:focus-visible {
      outline: 2px solid var(--dsw-alias-state-business-primary);
      outline-offset: 2px;
    }
    .dsh-harness-palette-card-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      min-width: 0;
    }
    .dsh-harness-palette-name {
      flex: 1 1 auto;
      min-width: 0;
      overflow: hidden;
      font-size: 14px;
      font-weight: 500;
      line-height: 20px;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .dsh-harness-palette-badge {
      flex: none;
      padding: 1px 7px;
      border-radius: 999px;
      background: var(--dsw-alias-state-business-primary);
      color: var(--dsw-alias-label-on-color);
      font-size: 11px;
      font-weight: 500;
      line-height: 17px;
    }
    .dsh-harness-palette-swatches {
      display: flex;
      gap: 3px;
      height: 22px;
      padding: 3px;
      border: 1px solid var(--dsw-alias-border-l2);
      border-radius: 8px;
      background: var(--dsw-alias-bg-base);
    }
    .dsh-harness-palette-swatch {
      flex: 1 1 0;
      min-width: 0;
      border-radius: 4px;
    }
    .dsh-harness-palette-card .dsh-harness-palette-hint { color: var(--dsw-alias-label-secondary); }
    .dsh-harness-palette-custom {
      display: flex;
      flex-direction: column;
      gap: 14px;
      padding-top: 18px;
      border-top: 1px solid var(--dsw-alias-border-l2);
    }
    .dsh-harness-palette-custom-head {
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      gap: 16px;
      min-width: 0;
    }
    .dsh-harness-palette-custom-copy { min-width: 0; }
    .dsh-harness-palette-custom-title {
      margin: 0;
      font-size: 14px;
      font-weight: 500;
      line-height: 22px;
    }
    .dsh-harness-palette-custom-copy .dsh-harness-palette-hint { margin-top: 4px; }
    .dsh-harness-palette-tags {
      display: flex;
      flex: 0 0 auto;
      flex-wrap: wrap;
      justify-content: flex-end;
      gap: 6px;
    }
    .dsh-harness-palette-tag {
      padding: 1px 8px;
      border: 1px solid var(--dsw-alias-border-l2);
      border-radius: 999px;
      color: var(--dsw-alias-label-secondary);
      font-size: 11px;
      line-height: 18px;
      white-space: nowrap;
    }
    .dsh-harness-palette-roles {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(290px, 1fr));
      gap: 10px 16px;
    }
    .dsh-harness-palette-role {
      display: flex;
      flex-direction: column;
      align-items: stretch;
      gap: 8px;
      min-width: 0;
      padding: 10px 12px;
      border: 1px solid var(--dsw-alias-border-l2);
      border-radius: 10px;
      background: var(--dsw-alias-bg-layer-1);
    }
    .dsh-harness-palette-role-copy {
      display: flex;
      flex: 1 1 auto;
      flex-direction: column;
      gap: 2px;
      min-width: 0;
      cursor: pointer;
    }
    .dsh-harness-palette-role-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      min-width: 0;
    }
    .dsh-harness-palette-roles .dsh-harness-palette-role-copy {
      flex: 0 0 auto;
      min-height: 40px;
    }
    .dsh-harness-palette-role-name {
      font-size: 13px;
      font-weight: 500;
      line-height: 18px;
    }
    .dsh-harness-palette-role-hint {
      color: var(--dsw-alias-label-secondary);
      font-size: 12px;
      line-height: 17px;
    }
    .dsh-harness-palette-role-controls {
      display: flex;
      flex: 1 1 auto;
      align-items: center;
      gap: 6px;
      min-width: 0;
    }
    .dsh-harness-palette-brand-role .dsh-harness-palette-role-copy { cursor: default; }
    .dsh-harness-palette-brand-sync {
      display: inline-flex;
      flex: none;
      align-items: center;
      gap: 6px;
      color: var(--dsw-alias-label-secondary);
      font-size: 12px;
      line-height: 18px;
      white-space: nowrap;
      cursor: pointer;
    }
    .dsh-harness-palette-brand-sync:has(.dsh-harness-palette-sync-input:checked) {
      color: var(--dsw-alias-label-primary);
    }
    .dsh-harness-palette-checkbox {
      position: relative;
      display: inline-flex;
      flex: none;
      width: 16px;
      height: 16px;
    }
    .dsh-harness-palette-sync-input {
      appearance: none;
      -webkit-appearance: none;
      box-sizing: border-box;
      flex: none;
      width: 16px;
      height: 16px;
      margin: 0;
      border: 0.5px solid var(--dsw-alias-border-l4);
      border-radius: var(--dsw-radius-xs, 4px);
      background: var(--dsw-alias-bg-layer-1);
      cursor: pointer;
    }
    .dsh-harness-palette-sync-input:checked {
      border-color: var(--dsw-alias-button-primary-fill);
      background: var(--dsw-alias-button-primary-fill);
    }
    .dsh-harness-palette-brand-sync:hover .dsh-harness-palette-sync-input {
      border-color: var(--dsw-alias-label-secondary);
    }
    .dsh-harness-palette-checkmark {
      position: absolute;
      inset: 0;
      width: 10px;
      height: 10px;
      margin: auto;
      background: var(--dsw-alias-label-primary-foreground);
      clip-path: polygon(14% 44%, 0 65%, 40% 100%, 100% 16%, 80% 0%, 38% 62%);
      pointer-events: none;
      transform: scale(0);
    }
    .dsh-harness-palette-sync-input:checked + .dsh-harness-palette-checkmark { transform: scale(1); }
    .dsh-harness-palette-sync-input:focus-visible {
      outline: 2px solid var(--dsw-alias-state-business-primary);
      outline-offset: 2px;
    }
    .dsh-harness-palette-color:disabled,
    .dsh-harness-palette-hex:disabled {
      opacity: 0.55;
      cursor: not-allowed;
    }
    .dsh-harness-palette-color {
      width: 42px;
      height: 34px;
      padding: 3px;
      border: 1px solid var(--dsw-alias-border-l2);
      border-radius: 8px;
      background: var(--dsw-alias-bg-base);
      cursor: pointer;
      box-sizing: border-box;
    }
    .dsh-harness-palette-hex {
      flex: 1 1 auto;
      width: auto;
      min-width: 0;
      height: 34px;
      padding: 0 8px;
      border: 1px solid var(--dsw-alias-border-l2);
      border-radius: 8px;
      background: var(--dsw-alias-bg-base);
      color: var(--dsw-alias-label-primary);
      font: inherit;
      font-size: 12px;
      box-sizing: border-box;
    }
    .dsh-harness-palette-hex:focus-visible {
      outline: 2px solid var(--dsw-alias-state-business-primary);
      outline-offset: 1px;
    }
    .dsh-harness-palette-actions {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 8px;
    }
    .dsh-harness-palette-import-input { display: none; }
    .dsh-harness-palette-apply,
    .dsh-harness-palette-secondary,
    .dsh-harness-palette-danger {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 6px;
      height: 36px;
      padding: 0 14px;
      border-radius: 8px;
      font: inherit;
      font-size: 13px;
      font-weight: 500;
      white-space: nowrap;
      cursor: pointer;
    }
    .dsh-harness-palette-button-icon {
      flex: none;
      width: 16px;
      height: 16px;
    }
    .dsh-harness-palette-apply {
      border: 1px solid var(--dsw-alias-state-business-primary);
      background: var(--dsw-alias-state-business-primary);
      color: var(--dsw-alias-label-on-color);
    }
    .dsh-harness-palette-apply:hover {
      border-color: var(--dsw-alias-button-info-hover);
      background: var(--dsw-alias-button-info-hover);
    }
    .dsh-harness-palette-apply:active:not(:disabled) {
      border-color: var(--dsw-alias-button-primary-hover);
      background: var(--dsw-alias-button-primary-hover);
    }
    .dsh-harness-palette-apply:disabled,
    .dsh-harness-palette-apply:disabled:hover {
      border-color: var(--dsw-alias-border-l2);
      background: var(--dsw-alias-bg-layer-2);
      color: var(--dsw-alias-label-secondary);
      cursor: progress;
    }
    .dsh-harness-palette-secondary {
      border: 1px solid var(--dsw-alias-border-l2);
      background: var(--dsw-alias-bg-layer-1);
      color: var(--dsw-alias-label-primary);
    }
    .dsh-harness-palette-secondary:hover:not(:disabled):not([aria-disabled="true"]) { background: var(--dsw-alias-interactive-bg-hover-solid); }
    .dsh-harness-palette-secondary:active:not(:disabled):not([aria-disabled="true"]) { background: var(--dsw-alias-interactive-bg-active); }
    .dsh-harness-palette-secondary[aria-disabled="true"] {
      color: var(--dsw-alias-label-secondary);
    }
    .dsh-harness-palette-secondary[aria-disabled="true"] {
      border-color: var(--dsw-alias-border-l2);
      cursor: not-allowed;
    }
    .dsh-harness-palette-secondary[aria-busy="true"] {
      cursor: progress;
    }
    .dsh-harness-palette-danger {
      border: 1px solid var(--dsw-alias-border-l2);
      background: var(--dsw-alias-bg-layer-1);
      color: color-mix(in srgb, var(--dsw-alias-state-error-primary) 78%, var(--dsw-alias-label-primary));
    }
    .dsh-harness-palette-danger:hover:not(:disabled) {
      border-color: color-mix(in srgb, var(--dsw-alias-state-error-primary) 38%, var(--dsw-alias-border-l2));
      background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 8%, var(--dsw-alias-bg-layer-1));
    }
    .dsh-harness-palette-danger:active:not(:disabled) {
      background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 14%, var(--dsw-alias-bg-layer-1));
    }
    .dsh-harness-palette-danger:disabled {
      border-color: var(--dsw-alias-border-l2);
      background: var(--dsw-alias-bg-layer-2);
      color: var(--dsw-alias-label-secondary);
      cursor: progress;
    }
    .dsh-harness-palette-error { color: var(--dsw-alias-state-error-primary); }
    .dsh-harness-palette-readonly {
      display: flex;
      flex-direction: column;
      gap: 12px;
      padding-top: 18px;
      border-top: 1px solid var(--dsw-alias-border-l2);
    }
    .dsh-harness-palette-readonly-head {
      display: flex;
      flex-direction: column;
      gap: 4px;
      min-width: 0;
    }
    .dsh-harness-palette-readonly-title {
      margin: 0;
      font-size: 14px;
      font-weight: 500;
      line-height: 22px;
    }
    .dsh-harness-palette-readonly-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(290px, 1fr));
      gap: 10px 16px;
    }
    .dsh-harness-palette-readonly-role {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      min-width: 0;
      padding: 10px 12px;
      border: 1px solid var(--dsw-alias-border-l2);
      border-radius: 10px;
      background: var(--dsw-alias-bg-layer-1);
    }
    .dsh-harness-palette-readonly-value {
      display: flex;
      flex: 0 0 auto;
      align-items: center;
      gap: 6px;
    }
    .dsh-harness-palette-readonly-role .dsh-harness-palette-role-copy { cursor: default; }
    .dsh-harness-palette-readonly-chip {
      display: block;
      width: 42px;
      height: 34px;
      border: 1px solid var(--dsw-alias-border-l2);
      border-radius: 8px;
      box-sizing: border-box;
    }
    .dsh-harness-palette-readonly-code {
      display: inline;
      color: var(--dsw-alias-label-secondary);
      font-family: ui-monospace, SFMono-Regular, Consolas, monospace;
      font-size: 12px;
      line-height: 34px;
    }
    .dsh-harness-palette-share {
      display: flex;
      flex-direction: column;
      gap: 12px;
      min-width: 0;
      padding-top: 18px;
      border-top: 1px solid var(--dsw-alias-border-l2);
    }
    .dsh-harness-palette-share-copy {
      display: flex;
      flex-direction: column;
      gap: 4px;
      min-width: 0;
    }
    .dsh-harness-palette-share-question {
      margin-top: 14px;
      margin-bottom: 2px;
    }
    .dsh-harness-palette-share-divider {
      width: 100%;
      margin: 4px 0 0;
      border: 0;
      border-top: 1px solid var(--dsw-alias-border-l2);
    }
    .dsh-harness-palette-share-steps {
      display: flex;
      flex-direction: column;
      gap: 6px;
      margin: 2px 0 0;
      padding-left: 0;
      list-style: none;
      color: var(--dsw-alias-label-secondary);
      font-size: 12px;
      line-height: 18px;
    }
    .dsh-harness-palette-share-plan {
      color: var(--dsw-alias-label-primary);
      font-weight: 600;
    }
    .dsh-harness-palette-share-keep {
      margin: 0;
      color: var(--dsw-alias-state-business-primary);
      font-size: 14px;
      line-height: 22px;
    }
    .dsh-harness-palette-share-code {
      padding: 1px 4px;
      border-radius: 4px;
      background: var(--dsw-alias-bg-layer-2);
      color: var(--dsw-alias-label-primary);
      font-family: ui-monospace, SFMono-Regular, Consolas, monospace;
      font-size: 11px;
    }
    .dsh-harness-palette-share-actions {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 8px;
    }
    .dsh-harness-palette-share-status,
    .dsh-harness-palette-file-status {
      margin: 0;
      color: var(--dsw-alias-label-secondary);
      font-size: 12px;
      line-height: 18px;
      overflow-wrap: anywhere;
    }
    .dsh-harness-palette-share-status[data-error="true"],
    .dsh-harness-palette-file-status[data-error="true"] {
      color: var(--dsw-alias-state-error-primary);
    }
    @media (max-width: 767px) {
      .dsh-harness-palette-screen { padding: 20px 16px 32px; }
    }
  `;

  const LOCALES = {
    zh: {
      title: 'Harness配色',
      intro: '为 DeepSeek Harness 提供多种配色主题。',
      scheme: '配色方案',
      selected: '当前',
      'palette.default.name': '默认配色',
      'palette.default.hint': 'Harness 的默认配色。',
      'palette.gilded.name': '玄金',
      'palette.gilded.hint': '以古金色为强调色，沉稳典雅，温润而有光泽。',
      'palette.silver.name': '月银',
      'palette.silver.hint': '以银蓝色为强调色，清冷通透，柔和如月光。',
      'palette.jade.name': '青玉',
      'palette.jade.hint': '以翡翠绿色为强调色，清雅温润，沉静而有生机。',
      'palette.cinnabar.name': '朱砂',
      'palette.cinnabar.hint': '以朱砂色为强调色，浓郁明艳，温暖而有分寸。',
      'palette.amethyst.name': '紫晶',
      'palette.amethyst.hint': '以柔紫色为强调色，温婉雅致，柔和而有层次。',
      'palette.ocean.name': '海蓝',
      'palette.ocean.hint': '以湖蓝色为强调色，澄澈清朗，舒缓如湖水。',
      'palette.custom.name': '自定义配色',
      'palette.custom.hint': '调配你的专属色彩。',
      customTitle: '自定义配色',
      customHint: '默认使用 Harness 当前模式的配色，深色与浅色分别保存。调整颜色时实时预览；未应用就离开会丢弃修改。点击「应用配色」保存当前模式；「恢复默认配色」会立即清除当前模式已保存的自定义值。',
      apply: '应用配色',
      reset: '恢复默认配色',
      customImport: '导入此配色',
      customExport: '导出此配色',
      customImporting: '正在导入此配色…',
      customExporting: '正在导出此配色…',
      customExported: '配色已导出，保存在 ',
      customExportFailed: '导出配色失败，请重试。',
      customImported: '配色已导入并应用。',
      customImportFailed: '导入失败，请选择由 Harness配色 导出的配色文件。',
      customApplyBeforeExport: '请先点击「应用配色」保存修改，再导出。',
      customApplyBeforeImport: '请先应用或恢复默认配色，再导入文件。',
      customFilesBlockedDirty: '有未应用的修改。应用配色或恢复默认配色后，即可导入或导出。',
      customFilesBlockedInvalid: '有未完成的颜色修改。请先修正并应用配色，或恢复默认配色，然后即可导入或导出。',
      readonlyTitle: '当前配色',
      readonlyHint: '当前方案的颜色仅作展示，不能修改。切换到「自定义配色」后可调整。',
      colorLabel: '颜色选择器',
      hexLabel: '十六进制颜色',
      'role.background.name': '背景色',
      'role.background.hint': '页面与主画布',
      'role.accent.name': '强调色',
      'role.accent.hint': '主要操作、选中态与焦点强调',
      'role.brand.name': '品牌标识色',
      'role.brand.hint': 'HARNESS 字标、模型名称与胶囊、预览徽标及发送按钮',
      brandSyncHint: '可跟随强调色，也可单独设置',
      brandSync: '与强调色一致',
      'mode.light': '当前：浅色模式',
      'mode.dark': '当前：深色模式',
      'custom.modified': '自定义配色',
      'custom.native': 'Harness 默认配色',
      noSettings: '此插件没有需要配置的设置项。',
      errorHex: '背景色、强调色与品牌标识色都必须是 6 位十六进制值，例如 #4176E6。',
      errorSave: '配色未能保存，已回到之前生效的配色。请检查本地存储后重试。',
      shareTitle: '想给其他电脑使用？',
      shareHint: '导出可安装的 Harness配色插件包，此操作不包含本机保存的配色偏好。如需沿用当前自定义配色，可单独导出配色文件。',
      shareInstallTitle: '安装方法',
      sharePlanOne: '方案一：',
      sharePlanTwo: '方案二：',
      sharePlanThree: '方案三：',
      shareStepOne: '在目标电脑上打开 DeepSeek Harness，进入「插件 → 添加插件」，在包名输入框中填写已下载 .tgz 的完整绝对路径，再点击安装并按界面提示启用。该输入框不是文件选择器。',
      shareStepTwo: '在目标电脑上，先把 .tgz 放到长期保留的固定目录，再让已启用插件管理工具且具有安装权限的 DeepSeek Harness Agent 通过 plugin_manager 从该位置安装；安装后不要删除或移动该 .tgz。其他 AI 需要能访问本地文件，并能运行 DSH CLI 或调用 DSH 插件管理接口。',
      shareStepThree: '命令行（CLI）可把插件安装到 Desktop 或 Web 使用的 profile，不是 Web 页面操作：先完全退出正在使用目标 profile 的 DeepSeek Harness，再将 <profile> 替换为实际 profile 名称、<package-path> 替换为 .tgz 的完整绝对路径后执行。若 dsh 不在 PATH 中，请改用 DSH 随附 CLI 的完整路径（Windows 通常为 DSH 安装目录下的 resources\\runtime\\cli\\bin\\dsh.cmd）：',
      shareKeepArchive: '三种安装方式都请先把 .tgz 放在长期保留的固定目录，安装后不要删除或移动。当前运行使用 profile 内已安装的文件，不依赖原归档；但 DSH 升级或重新安装 profile 需要重建依赖时，会按 profile 中记录的绝对路径重新读取 .tgz。',
      shareCopy: '复制安装说明',
      shareDownload: '导出安装包',
      shareDownloading: '正在生成安装包…',
      shareSaved: '安装包已生成，保存在 ',
      shareDownloadFailed: '生成安装包失败，请确认 Harness配色 插件已启用后重试。',
      shareCopied: '安装说明已复制。',
      shareCopyFailed: '复制失败，请手动选择上方说明复制。',
      shareCopyText: 'Harness配色安装说明\n将导出的安装包复制到目标电脑后，按以下任一方式安装：\n方案一（在客户端内安装）：在目标电脑上打开 DeepSeek Harness，进入「插件 → 添加插件」，在包名输入框中填写已下载 .tgz 的完整绝对路径，再点击安装并按界面提示启用；该输入框不是文件选择器。\n方案二（由 Agent 安装）：让已启用插件管理工具且具有安装权限的 DeepSeek Harness Agent 通过 plugin_manager 安装该 .tgz；其他 AI 需要能访问本地文件，并能运行 DSH CLI 或调用 DSH 插件管理接口。\n方案三（命令行 CLI）：CLI 不是 Web 页面操作，可把插件安装到 Desktop 或 Web 使用的 profile。先完全退出正在使用目标 profile 的 DeepSeek Harness，再将 <profile> 替换为实际 profile 名称、<package-path> 替换为 .tgz 的完整绝对路径，执行：dsh plugin --profile <profile> add "<package-path>"。若 dsh 不在 PATH 中，请改用 DSH 随附 CLI 的完整路径（Windows 通常为 DSH 安装目录下的 resources\\runtime\\cli\\bin\\dsh.cmd）。\n安装并启用后，从侧边栏打开「Harness配色」并选择配色方案。默认配色不修改 Harness 的原生外观。',
    },
    en: {
      title: 'Harness Palette',
      intro: 'Provides a variety of color themes for DeepSeek Harness.',
      scheme: 'Color schemes',
      selected: 'Active',
      'palette.default.name': 'Default',
      'palette.default.hint': 'The default Harness color scheme.',
      'palette.gilded.name': 'Obsidian Gold',
      'palette.gilded.hint': 'With antique gold as the accent color, this palette feels poised, warm, and lustrous.',
      'palette.silver.name': 'Moon Silver',
      'palette.silver.hint': 'With silver-blue as the accent color, this palette feels cool, clear, and luminous.',
      'palette.jade.name': 'Jade',
      'palette.jade.hint': 'With jade-green as the accent color, this palette feels fresh, serene, and vital.',
      'palette.cinnabar.name': 'Cinnabar',
      'palette.cinnabar.hint': 'With cinnabar-red as the accent color, this palette feels rich, vivid, and grounded.',
      'palette.amethyst.name': 'Amethyst',
      'palette.amethyst.hint': 'With soft purple as the accent color, this palette feels gentle, elegant, and layered.',
      'palette.ocean.name': 'Ocean',
      'palette.ocean.hint': 'With lake-blue as the accent color, this palette feels clear, calm, and refreshing.',
      'palette.custom.name': 'Custom',
      'palette.custom.hint': 'Make the palette uniquely yours.',
      customTitle: 'Custom colors',
      customHint: 'Defaults use Harness colors for the active dark or light mode; each mode saves separately. Color changes preview live and are discarded if you leave without applying. Apply colors saves the current mode; Restore defaults immediately clears that mode\'s saved custom values.',
      apply: 'Apply colors',
      reset: 'Restore defaults',
      customImport: 'Import this palette',
      customExport: 'Export this palette',
      customImporting: 'Importing this palette…',
      customExporting: 'Exporting this palette…',
      customExported: 'Palette exported to ',
      customExportFailed: 'Could not export the palette. Try again.',
      customImported: 'Palette imported and applied.',
      customImportFailed: 'Import failed. Choose a palette file exported by Harness Palette.',
      customApplyBeforeExport: 'Apply the current colors before exporting.',
      customApplyBeforeImport: 'Apply or restore the current colors before importing a file.',
      customFilesBlockedDirty: 'You have unapplied changes. Apply colors or restore defaults to enable import and export.',
      customFilesBlockedInvalid: 'Finish the color edits by fixing the hex values and applying them, or restore defaults, to enable import and export.',
      readonlyTitle: 'Current colors',
      readonlyHint: 'This scheme is display-only. Select Custom to adjust its colors.',
      colorLabel: 'color picker',
      hexLabel: 'hex color',
      'role.background.name': 'Background',
      'role.background.hint': 'Page and main canvas',
      'role.accent.name': 'Accent',
      'role.accent.hint': 'Primary actions, selection and focus',
      'role.brand.name': 'Brand identity',
      'role.brand.hint': 'HARNESS wordmark, model name and capsule, preview badge, and send button',
      brandSyncHint: 'Match accent, or set this color separately',
      brandSync: 'Match accent',
      'mode.light': 'Current: Light mode',
      'mode.dark': 'Current: Dark mode',
      'custom.modified': 'Custom colors',
      'custom.native': 'Harness default colors',
      noSettings: 'This plugin has no registered settings.',
      errorHex: 'Background, accent, and brand identity must be 6-digit hex values such as #4176E6.',
      errorSave: 'The colors were not saved and the previous appearance was restored. Check local storage and try again.',
      shareTitle: 'Want to use it on another computer?',
      shareHint: 'Exports an installable Harness Palette package. This action does not include color preferences saved on this computer. To reuse your custom colors, export them separately as a palette file.',
      shareInstallTitle: 'Installation',
      sharePlanOne: 'Option 1:',
      sharePlanTwo: 'Option 2:',
      sharePlanThree: 'Option 3:',
      shareStepOne: 'On the target computer, open DeepSeek Harness, go to Plugins → Add plugin, enter the full absolute path to the downloaded .tgz in the package name field, then click Install and follow the on-screen prompt to enable it. This field is a spec input, not a file picker.',
      shareStepTwo: 'On the target computer, first place the .tgz in a durable folder, then ask a DeepSeek Harness Agent with plugin management enabled and installation permission to install it from that location through plugin_manager; do not delete or move the .tgz after installation. Another AI can do so only if it can access the local file and run the DSH CLI or call the DSH plugin manager.',
      shareStepThree: 'The command line (CLI) can install the package into a profile used by Desktop or Web; it is not a Web page action. Fully quit DeepSeek Harness for the target profile, replace <profile> with the actual profile name and <package-path> with the full absolute path to the .tgz, then run the command. If dsh is not on PATH, invoke the CLI bundled with DSH instead (on Windows this is usually resources\\runtime\\cli\\bin\\dsh.cmd under the DSH installation directory):',
      shareKeepArchive: 'For all three installation methods, first place the .tgz in a durable folder and do not delete or move it after installation. The current install uses files inside the profile and does not depend on the original archive; however, DSH re-reads the .tgz from its recorded absolute path when an upgrade or profile reinstall needs to rebuild dependencies.',
      shareCopy: 'Copy install steps',
      shareDownload: 'Export package',
      shareDownloading: 'Building package…',
      shareSaved: 'Package created and saved at ',
      shareDownloadFailed: 'Could not build the package. Make sure Harness Palette is enabled and try again.',
      shareCopied: 'Install steps copied.',
      shareCopyFailed: 'Copy failed. Select the steps above and copy them manually.',
      shareCopyText: 'Harness Palette installation\nCopy the exported package to the target computer, then use any of the following methods:\nOption 1 (inside the client): Open DeepSeek Harness on the target computer, go to Plugins → Add plugin, enter the full absolute path to the downloaded .tgz in the package name field, then click Install and follow the on-screen prompt to enable it. This field is a spec input, not a file picker.\nOption 2 (Agent-assisted): Ask a DeepSeek Harness Agent with plugin management enabled and installation permission to install the .tgz through plugin_manager. Another AI can do so only if it can access the local file and run the DSH CLI or call the DSH plugin manager.\nOption 3 (command line, CLI): The CLI is not a Web page action and can install into a Desktop or Web profile. Fully quit DeepSeek Harness for the target profile, replace <profile> with the actual profile name and <package-path> with the full absolute path to the .tgz, then run: dsh plugin --profile <profile> add \"<package-path>\". If dsh is not on PATH, invoke the CLI bundled with DSH instead (on Windows this is usually resources\\runtime\\cli\\bin\\dsh.cmd under the DSH installation directory).\nOnce installed and enabled, open Harness Palette from the sidebar and choose a color scheme. The default colors leave Harness\'s native appearance unchanged.',
    },
  };

  window.__ModuleLoader__.load({
    id: PACKAGE_ID,
    factory(require) {
      const React = require('react');
      const h = React.createElement;

      const BUTTON_ICON_PATHS = Object.freeze({
        apply: Object.freeze(['M3.25 8.25 6.5 10.5 12.75 4.5']),
        reset: Object.freeze([
          'M5.5 5.25h4.75a3.75 3.75 0 1 1 0 7.5H6',
          'M8.25 2 5 5.25 8.25 8.5',
        ]),
        import: Object.freeze([
          'M8 2.75v8',
          'm4.75 7.75 3.25 3.25 3.25-3.25',
          'M2.75 12.25v1.5h10.5v-1.5',
        ]),
        export: Object.freeze([
          'M8 11.25v-8',
          'm4.75 5.75 3.25-3.25 3.25 3.25',
          'M2.75 12.25v1.5h10.5v-1.5',
        ]),
        copy: Object.freeze([
          'M5.5 10.25H4.25A1.5 1.5 0 0 1 2.75 8.75V4.25A1.5 1.5 0 0 1 4.25 2.75H8.75A1.5 1.5 0 0 1 10.25 4.25V5.5',
          'M7.75 6.25H13.25A1.5 1.5 0 0 1 14.75 7.75V13.25A1.5 1.5 0 0 1 13.25 14.75H7.75A1.5 1.5 0 0 1 6.25 13.25V7.75A1.5 1.5 0 0 1 7.75 6.25Z',
        ]),
      });

      function ButtonIcon(props) {
        return h('svg', {
          className: 'dsh-harness-palette-button-icon',
          xmlns: 'http://www.w3.org/2000/svg',
          width: 16,
          height: 16,
          viewBox: '0 0 16 16',
          fill: 'none',
          stroke: 'currentColor',
          strokeWidth: 1.5,
          strokeLinecap: 'round',
          strokeLinejoin: 'round',
          'aria-hidden': true,
          focusable: false,
        }, BUTTON_ICON_PATHS[props.name].map((path, index) => h('path', { key: index, d: path })));
      }

      function ReadOnlyPalette(props) {
        const { t, colors } = props;
        return h('section', { className: 'dsh-harness-palette-readonly', 'aria-label': t('readonlyTitle') },
          h('div', { className: 'dsh-harness-palette-readonly-head' },
            h('h3', { className: 'dsh-harness-palette-readonly-title' }, t('readonlyTitle')),
            h('p', { className: 'dsh-harness-palette-hint' }, t('readonlyHint'))),
          h('div', { className: 'dsh-harness-palette-readonly-grid' }, CUSTOM_ROLES.map((role) => h('div', {
            className: role === 'brand'
              ? 'dsh-harness-palette-readonly-role dsh-harness-palette-brand-role'
              : 'dsh-harness-palette-readonly-role',
            key: role,
          },
          h('div', { className: 'dsh-harness-palette-role-copy' },
            h('span', { className: 'dsh-harness-palette-role-name' }, t(`role.${role}.name`)),
            h('span', { className: 'dsh-harness-palette-role-hint' }, t(`role.${role}.hint`))),
          h('div', { className: 'dsh-harness-palette-readonly-value' },
            h('span', {
              className: 'dsh-harness-palette-readonly-chip',
              style: { backgroundColor: colors[role] },
              'aria-hidden': true,
            }),
            h('code', { className: 'dsh-harness-palette-readonly-code' }, colors[role]))))));
      }

      function ShareSection(props) {
        const { t } = props;
        const [busy, setBusy] = React.useState(false);
        const [status, setStatus] = React.useState(null);
        React.useEffect(() => {
          const clear = () => setStatus(null);
          const clearWhenHidden = () => {
            if (document.visibilityState === 'hidden') clear();
          };
          window.addEventListener('blur', clear);
          document.addEventListener('visibilitychange', clearWhenHidden);
          return () => {
            window.removeEventListener('blur', clear);
            document.removeEventListener('visibilitychange', clearWhenHidden);
          };
        }, []);
        const download = async () => {
          if (busy) return;
          setBusy(true);
          setStatus(null);
          try {
            const result = await saveShareArchive();
            if (result.status === 'saved') {
              setStatus({ key: 'shareSaved', error: false, path: result.path });
            }
          } catch {
            setStatus({ key: 'shareDownloadFailed', error: true });
          } finally {
            setBusy(false);
          }
        };
        const copy = async () => {
          try {
            if (!navigator.clipboard || typeof navigator.clipboard.writeText !== 'function') throw new Error('Clipboard unavailable');
            await navigator.clipboard.writeText(`${t('shareCopyText')}\n\n${t('shareKeepArchive')}`);
            setStatus({ key: 'shareCopied', error: false });
          } catch {
            setStatus({ key: 'shareCopyFailed', error: true });
          }
        };
        return h('section', { className: 'dsh-harness-palette-share', 'aria-label': t('shareInstallTitle') },
          h('div', { className: 'dsh-harness-palette-share-copy' },
            h('h3', { className: 'dsh-harness-palette-readonly-title' }, t('shareInstallTitle')),
            h('ol', { className: 'dsh-harness-palette-share-steps' },
              h('li', null,
                h('strong', { className: 'dsh-harness-palette-share-plan' }, t('sharePlanOne')), ' ',
                t('shareStepOne')),
              h('li', null,
                h('strong', { className: 'dsh-harness-palette-share-plan' }, t('sharePlanTwo')), ' ',
                t('shareStepTwo')),
              h('li', null,
                h('strong', { className: 'dsh-harness-palette-share-plan' }, t('sharePlanThree')), ' ',
                t('shareStepThree'), ' ',
                h('code', { className: 'dsh-harness-palette-share-code' }, 'dsh plugin --profile <profile> add "<package-path>"'))),
            h('hr', { className: 'dsh-harness-palette-share-divider', 'aria-hidden': true }),
            h('h4', {
              className: 'dsh-harness-palette-readonly-title dsh-harness-palette-share-question',
            }, t('shareTitle')),
            h('p', { className: 'dsh-harness-palette-hint' }, t('shareHint'))),
          h('div', { className: 'dsh-harness-palette-share-actions' },
            h('button', {
              className: 'dsh-harness-palette-apply',
              type: 'button',
              disabled: busy,
              onClick: () => { void download(); },
            }, h(ButtonIcon, { name: 'export' }), t(busy ? 'shareDownloading' : 'shareDownload')),
            h('button', {
              className: 'dsh-harness-palette-secondary',
              type: 'button',
              onClick: () => { void copy(); },
            }, h(ButtonIcon, { name: 'copy' }), t('shareCopy'))),
          status === null ? null : h('p', {
            className: 'dsh-harness-palette-share-status',
            role: 'status',
            'data-error': status.error ? 'true' : 'false',
          }, status.path === undefined ? t(status.key) : `${t(status.key)}${status.path}`),
          h('hr', { className: 'dsh-harness-palette-share-divider', 'aria-hidden': true }),
          h('p', { className: 'dsh-harness-palette-share-keep' }, t('shareKeepArchive')));
      }

      function SettingsPanel(props) {
        const { t, store, nativeView, preview } = props;
        const settings = React.useSyncExternalStore(store.subscribe, store.getSnapshot, store.getSnapshot);
        const nativeScheme = React.useSyncExternalStore(nativeView.subscribe, nativeView.getSnapshot, nativeView.getSnapshot);
        const variant = settings.custom[nativeScheme];
        const applied = variant.touched ? variant.colors : NATIVE_COLORS[nativeScheme];
        const appliedBrandFollowsAccent = variant.touched ? variant.brandFollowsAccent === true : false;
        const appliedKey = `${CUSTOM_ROLES.map((role) => applied[role]).join('|')}|${appliedBrandFollowsAccent ? 'brand' : 'plain'}`;
        const [drafts, setDraftsState] = React.useState(() => ({ ...applied }));
        const draftsRef = React.useRef(drafts);
        const [brandFollowsAccent, setBrandFollowsAccentState] = React.useState(() => appliedBrandFollowsAccent);
        const brandFollowsAccentRef = React.useRef(brandFollowsAccent);
        const [customMessage, setCustomMessage] = React.useState(null);
        const [customFileNotice, setCustomFileNotice] = React.useState(null);
        const [customFileBusy, setCustomFileBusy] = React.useState(null);
        const importInputRef = React.useRef(null);
        const [message, setMessage] = React.useState(null);
        const isCustom = settings.palette === 'custom';
        const writeDrafts = (next) => {
          draftsRef.current = next;
          setDraftsState(next);
        };
        const writeBrandFollowsAccent = (next) => {
          brandFollowsAccentRef.current = next;
          setBrandFollowsAccentState(next);
        };

        React.useEffect(() => {
          preview.cancel();
          writeDrafts({ ...applied });
          writeBrandFollowsAccent(appliedBrandFollowsAccent);
          setCustomMessage(null);
        }, [settings.palette, nativeScheme, appliedKey]);
        React.useEffect(() => { setCustomFileNotice(null); }, [nativeScheme]);
        React.useEffect(() => {
          const clear = () => setCustomFileNotice(null);
          const clearWhenHidden = () => {
            if (document.visibilityState === 'hidden') clear();
          };
          window.addEventListener('blur', clear);
          document.addEventListener('visibilitychange', clearWhenHidden);
          return () => {
            window.removeEventListener('blur', clear);
            document.removeEventListener('visibilitychange', clearWhenHidden);
          };
        }, []);
        React.useEffect(() => () => { preview.cancel(); }, [preview]);

        const choose = (id) => {
          preview.cancel();
          if (id === 'custom') {
            const target = settings.custom[nativeScheme];
            const targetColors = target.touched ? target.colors : NATIVE_COLORS[nativeScheme];
            writeDrafts({ ...targetColors });
            writeBrandFollowsAccent(target.touched ? target.brandFollowsAccent === true : false);
            setCustomMessage(null);
            setCustomFileNotice(null);
          }
          try {
            store.setPalette(id);
            setMessage(null);
            setCustomFileNotice(null);
          } catch {
            setMessage('errorSave');
          }
        };
        const setDraft = (role, value) => {
          if (role === 'brand' && brandFollowsAccentRef.current) return;
          const next = { ...draftsRef.current, [role]: value };
          writeDrafts(next);
          setCustomMessage(null);
          setCustomFileNotice(null);
          const normalized = normalizeColorSet(next);
          // Hex fields are briefly incomplete while typing. Keep the last
          // valid preview alive until the new value parses, rather than
          // tearing down and recreating the preview sheet on every keystroke.
          if (normalized !== null) preview.show(nativeScheme, normalized, brandFollowsAccentRef.current);
        };
        const setBrandFollowsAccent = (next) => {
          if (next) {
            const brand = normalizeHex(draftsRef.current.brand) ?? applied.brand;
            if (brand !== draftsRef.current.brand) writeDrafts({ ...draftsRef.current, brand });
          }
          writeBrandFollowsAccent(next);
          setCustomMessage(null);
          setCustomFileNotice(null);
          const normalized = normalizeColorSet(draftsRef.current);
          if (normalized !== null) preview.show(nativeScheme, normalized, next);
        };
        const submit = (event) => {
          event.preventDefault();
          const normalized = normalizeColorSet(draftsRef.current);
          if (normalized === null) {
            setCustomMessage('errorHex');
            preview.cancel();
            return;
          }
          preview.cancel();
          try {
            store.saveCustomColors(nativeScheme, normalized, brandFollowsAccentRef.current);
            writeDrafts({ ...normalized });
            setCustomMessage(null);
            setCustomFileNotice(null);
          } catch {
            preview.cancel();
            setCustomMessage('errorSave');
          }
        };
        const reset = () => {
          preview.cancel();
          const defaults = { ...NATIVE_COLORS[nativeScheme] };
          try {
            store.resetCustom(nativeScheme);
            writeDrafts(defaults);
            writeBrandFollowsAccent(false);
            setCustomMessage(null);
            setCustomFileNotice(null);
          } catch {
            writeDrafts({ ...applied });
            writeBrandFollowsAccent(appliedBrandFollowsAccent);
            setCustomMessage('errorSave');
          }
        };
        const customDraftState = () => {
          const normalized = normalizeColorSet(draftsRef.current);
          if (normalized === null) return 'invalid';
          return customDraftMatchesApplied(
            normalized,
            brandFollowsAccentRef.current,
            applied,
            appliedBrandFollowsAccent,
          ) ? 'ready' : 'dirty';
        };
        const guardCustomFileAction = (action) => {
          setCustomFileNotice(null);
          if (!isCustom) return false;
          const state = customDraftState();
          if (state === 'invalid') {
            setCustomMessage('errorHex');
            return false;
          }
          if (state === 'dirty') {
            setCustomFileNotice({
              key: action === 'export' ? 'customApplyBeforeExport' : 'customApplyBeforeImport',
              error: true,
            });
            return false;
          }
          setCustomMessage(null);
          return true;
        };
        const exportCustom = async () => {
          if (customFileBusy !== null || !guardCustomFileAction('export')) return;
          setCustomFileBusy('export');
          try {
            const payload = createPaletteExport(settings);
            const blob = new Blob([`${JSON.stringify(payload, null, 2)}\n`], { type: 'application/json' });
            const result = await saveBlob(blob, PALETTE_EXPORT_FILENAME, 'application/json');
            if (result.status === 'saved') {
              setCustomFileNotice({ key: 'customExported', error: false, path: result.path });
            }
          } catch {
            setCustomFileNotice({ key: 'customExportFailed', error: true });
          } finally {
            setCustomFileBusy(null);
          }
        };
        const pickImportCustom = () => {
          if (customFileBusy !== null || !guardCustomFileAction('import')) return;
          const input = importInputRef.current;
          if (input !== null) {
            input.value = '';
            input.click();
          }
        };
        const importCustom = async (event) => {
          const input = event.currentTarget;
          const file = input.files && input.files[0];
          input.value = '';
          if (!file || customFileBusy !== null || !guardCustomFileAction('import')) return;
          if ((typeof file.size === 'number' && file.size > PALETTE_EXPORT_MAX_BYTES)) {
            setCustomFileNotice({ key: 'customImportFailed', error: true });
            return;
          }
          setCustomFileBusy('import');
          try {
            if (typeof file.text !== 'function') throw new TypeError('Selected file cannot be read');
            const text = await file.text();
            if (text.length > PALETTE_EXPORT_MAX_BYTES) throw new TypeError('Palette file is too large');
            const parsed = parsePaletteExport(JSON.parse(text));
            preview.cancel();
            const target = parsed.custom[nativeScheme];
            writeDrafts({ ...(target.touched ? target.colors : NATIVE_COLORS[nativeScheme]) });
            writeBrandFollowsAccent(target.touched ? target.brandFollowsAccent === true : false);
            store.importCustomPalette(parsed);
            setMessage(null);
            setCustomMessage(null);
            setCustomFileNotice({ key: 'customImported', error: false });
          } catch {
            setCustomFileNotice({ key: 'customImportFailed', error: true });
          } finally {
            setCustomFileBusy(null);
          }
        };
        const customDraftStatus = isCustom ? customDraftState() : 'ready';
        const customFileBlocked = customDraftStatus !== 'ready';
        const customFileHint = customFileBlocked
          ? (customDraftStatus === 'invalid' ? 'customFilesBlockedInvalid' : 'customFilesBlockedDirty')
          : null;

        const pickedBackground = normalizeHex(drafts.background) ?? applied.background;
        const pickedAccent = normalizeHex(drafts.accent) ?? applied.accent;
        const pickedBrand = normalizeHex(drafts.brand) ?? applied.brand;
        const draftPreview = isCustom
          ? { background: pickedBackground, accent: pickedAccent, brand: pickedBrand }
          : null;
        const cards = PALETTE_IDS.map((id) => {
          const selected = settings.palette === id;
          const preview = previewPalette(id, settings, nativeScheme, draftPreview, brandFollowsAccent);
          const swatches = [preview.background, preview.accent, preview.brand];
          return h('button', {
            key: id,
            type: 'button',
            className: 'dsh-harness-palette-card',
            'aria-pressed': selected,
            'data-palette': id,
            onClick: () => { choose(id); },
          },
          h('span', { className: 'dsh-harness-palette-card-head' },
            h('span', { className: 'dsh-harness-palette-name', title: t(`palette.${id}.name`) }, t(`palette.${id}.name`)),
            selected ? h('span', { className: 'dsh-harness-palette-badge' }, t('selected')) : null),
          h('span', { className: 'dsh-harness-palette-swatches', 'aria-hidden': true },
            swatches.map((color, index) => h('span', {
              key: index,
              className: 'dsh-harness-palette-swatch',
              style: { backgroundColor: color },
            }))),
          h('span', { className: 'dsh-harness-palette-hint' }, t(`palette.${id}.hint`)));
        });
        const importFileButton = h('button', {
          key: 'palette-import',
          className: 'dsh-harness-palette-secondary',
          type: 'button',
          'aria-disabled': customFileBlocked || customFileBusy !== null ? 'true' : undefined,
          'aria-busy': customFileBusy === 'import' ? 'true' : undefined,
          'aria-describedby': customFileHint === null ? undefined : 'dsh-harness-palette-file-hint',
          title: customFileHint === null ? undefined : t(customFileHint),
          onClick: pickImportCustom,
        }, h(ButtonIcon, { name: 'import' }),
        t(customFileBusy === 'import' ? 'customImporting' : 'customImport'));
        const exportFileButton = h('button', {
          key: 'palette-export',
          className: 'dsh-harness-palette-secondary',
          type: 'button',
          'aria-disabled': customFileBlocked || customFileBusy !== null ? 'true' : undefined,
          'aria-busy': customFileBusy === 'export' ? 'true' : undefined,
          'aria-describedby': customFileHint === null ? undefined : 'dsh-harness-palette-file-hint',
          title: customFileHint === null ? undefined : t(customFileHint),
          onClick: () => { void exportCustom(); },
        }, h(ButtonIcon, { name: 'export' }),
        t(customFileBusy === 'export' ? 'customExporting' : 'customExport'));

        let detail;
        if (isCustom) {
          const roles = ['background', 'accent'].map((role) => {
            const picked = normalizeHex(drafts[role]) ?? applied[role];
            const inputId = `dsh-harness-palette-${nativeScheme}-${role}`;
            return h('div', { className: 'dsh-harness-palette-role', key: role },
              h('label', { className: 'dsh-harness-palette-role-copy', htmlFor: inputId },
                h('span', { className: 'dsh-harness-palette-role-name' }, t(`role.${role}.name`)),
                h('span', { className: 'dsh-harness-palette-role-hint' }, t(`role.${role}.hint`))),
              h('div', { className: 'dsh-harness-palette-role-controls' },
                h('input', {
                  className: 'dsh-harness-palette-color',
                  type: 'color',
                  value: picked,
                  'aria-label': `${t(`role.${role}.name`)} ${t('colorLabel')}`,
                  onChange: (event) => { setDraft(role, event.target.value.toUpperCase()); },
                }),
                h('input', {
                  id: inputId,
                  className: 'dsh-harness-palette-hex',
                  type: 'text',
                  value: drafts[role],
                  maxLength: 7,
                  spellCheck: false,
                  autoComplete: 'off',
                  'aria-label': `${t(`role.${role}.name`)} ${t('hexLabel')}`,
                  onChange: (event) => { setDraft(role, event.target.value); },
                })));
          });
          const brandLocked = brandFollowsAccent;
          const brandDisplay = brandLocked ? pickedAccent : pickedBrand;
          const brandInputId = `dsh-harness-palette-${nativeScheme}-brand`;
          const brandSyncId = `dsh-harness-palette-${nativeScheme}-brand-sync`;
          const brandSyncControl = h('label', {
            className: 'dsh-harness-palette-brand-sync',
            htmlFor: brandSyncId,
          },
          h('span', { className: 'dsh-harness-palette-checkbox' },
            h('input', {
              id: brandSyncId,
              className: 'dsh-harness-palette-sync-input',
              type: 'checkbox',
              checked: brandFollowsAccent,
              onChange: (event) => { setBrandFollowsAccent(event.target.checked); },
            }),
            h('span', { className: 'dsh-harness-palette-checkmark', 'aria-hidden': true })),
          h('span', null, t('brandSync')));
          const brandRole = h('div', { className: 'dsh-harness-palette-role dsh-harness-palette-brand-role', key: 'brand' },
            h('div', { className: 'dsh-harness-palette-role-copy' },
              h('div', { className: 'dsh-harness-palette-role-head' },
                h('span', { className: 'dsh-harness-palette-role-name' }, t('role.brand.name')),
                brandSyncControl),
              h('span', { className: 'dsh-harness-palette-role-hint' }, t('brandSyncHint'))),
            h('div', { className: 'dsh-harness-palette-role-controls' },
              h('input', {
                className: 'dsh-harness-palette-color',
                type: 'color',
                value: brandDisplay,
                disabled: brandLocked,
                'aria-label': `${t('role.brand.name')} ${t('colorLabel')}`,
                onChange: (event) => { setDraft('brand', event.target.value.toUpperCase()); },
              }),
              h('input', {
                id: brandInputId,
                className: 'dsh-harness-palette-hex',
                type: 'text',
                value: brandDisplay,
                disabled: brandLocked,
                maxLength: 7,
                spellCheck: false,
                autoComplete: 'off',
                'aria-label': `${t('role.brand.name')} ${t('hexLabel')}`,
                onChange: (event) => { setDraft('brand', event.target.value); },
              })));
          detail = h('form', { className: 'dsh-harness-palette-custom', onSubmit: submit },
            h('div', { className: 'dsh-harness-palette-custom-head' },
              h('div', { className: 'dsh-harness-palette-custom-copy' },
                h('h3', { className: 'dsh-harness-palette-custom-title' }, t('customTitle')),
                h('p', { className: 'dsh-harness-palette-hint' }, t('customHint'))),
              h('div', { className: 'dsh-harness-palette-tags' },
                h('span', { className: 'dsh-harness-palette-tag' }, t(variant.touched ? 'custom.modified' : 'custom.native')))),
            h('div', { className: 'dsh-harness-palette-roles' }, [...roles, brandRole]),
            h('div', { className: 'dsh-harness-palette-actions' },
              h('button', { className: 'dsh-harness-palette-apply', type: 'submit' },
              h(ButtonIcon, { name: 'apply' }), t('apply')),
              h('button', { className: 'dsh-harness-palette-danger', type: 'button', onClick: reset },
                h(ButtonIcon, { name: 'reset' }), t('reset')),
              importFileButton,
              exportFileButton),
            customFileHint === null ? null : h('p', {
              id: 'dsh-harness-palette-file-hint',
              className: 'dsh-harness-palette-hint',
            }, t(customFileHint)),
            customMessage === null ? null : h('p', { className: 'dsh-harness-palette-error', role: 'alert' }, t(customMessage)));
        } else {
          detail = h(ReadOnlyPalette, {
            t,
            colors: previewPalette(settings.palette, settings, nativeScheme, null, false),
          });
        }

        return h('div', { className: 'dsh-harness-palette-panel' },
          h('p', { className: 'dsh-harness-palette-intro' }, t('intro')),
          h('section', { className: 'dsh-harness-palette-section', 'aria-label': t('scheme') },
            h('div', { className: 'dsh-harness-palette-section-head' },
              h('h3', { className: 'dsh-harness-palette-heading' }, t('scheme')),
              h('div', { className: 'dsh-harness-palette-tags' },
                h('span', { className: 'dsh-harness-palette-tag' }, t(`mode.${nativeScheme}`)))),
            h('div', { className: 'dsh-harness-palette-grid', role: 'group', 'aria-label': t('scheme') }, cards)),
          detail,
          isCustom ? h('input', {
            ref: importInputRef,
            className: 'dsh-harness-palette-import-input',
            type: 'file',
            accept: '.json,application/json',
            tabIndex: -1,
            'aria-hidden': true,
            onChange: (event) => { void importCustom(event); },
          }) : null,
          isCustom && customFileNotice !== null ? h('p', {
            className: 'dsh-harness-palette-file-status',
            role: customFileNotice.error ? 'alert' : 'status',
            'data-error': customFileNotice.error ? 'true' : 'false',
          }, customFileNotice.path === undefined
            ? t(customFileNotice.key)
            : `${t(customFileNotice.key)}${customFileNotice.path}`) : null,
          message === null ? null : h('p', { className: 'dsh-harness-palette-error', role: 'alert' }, t(message)),
          h(ShareSection, { t }));
      }

      function HarnessPanelIcon(props) {
        const size = typeof props.size === 'number' ? props.size : 16;
        return h('svg', {
          className: 'dsh-harness-palette-panel-icon',
          xmlns: 'http://www.w3.org/2000/svg',
          width: size,
          height: (size * 17.04) / 23.16,
          viewBox: '0 0 23.16 17.04',
          fill: 'currentColor',
          'aria-hidden': true,
          focusable: false,
        }, h('path', { d: HARNESS_FISH_PATH }));
      }

      function PaletteScreen(props) {
        return h('div', { className: 'dsh-harness-palette-screen' },
          h('div', { className: 'dsh-harness-palette-screen-inner' },
            h('section', { className: 'dsh-harness-palette-page' },
              h('h2', { className: 'dsh-harness-palette-title' }, props.t('title')),
              h(SettingsPanel, props))));
      }

      function NoSettingsNotice(props) {
        return h('p', { className: 'dsh-harness-palette-no-settings' }, props.t('noSettings'));
      }

      return {
        inject: ['slots', 'theme', 'locale'],
        apply(ctx) {
          const store = createSettingsStore();
          const controller = createPaletteController(ctx, store);
          const style = document.createElement('style');
          style.dataset.plugin = PACKAGE_ID;
          style.textContent = STYLES;
          document.head.append(style);
          ctx.effect(() => () => style.remove(), `${PACKAGE_ID}: settings styles`);
          ctx.effect(() => controller.start(), `${PACKAGE_ID}: adaptive color palette`);
          ctx.effect(
            () => ctx.locale.register(LOCALE_NAMESPACE, LOCALES),
            `${PACKAGE_ID}: settings locale`,
          );

          const t = ctx.locale.bind(LOCALE_NAMESPACE);
          const injected = () => ({ store, nativeView: controller.nativeView, preview: controller.preview });
          ctx.slots.inject('main', () => ctx.slots.register({
            name: 'main',
            key: PANEL_ID,
            locale: LOCALE_NAMESPACE,
            inject: injected,
          }, PaletteScreen));
          ctx.slots.inject('sidebar.panellist', () => ctx.slots.register({
            name: 'sidebar.panellist',
            id: PANEL_ID,
            order: 950,
            label: () => t('title'),
            locale: LOCALE_NAMESPACE,
          }, HarnessPanelIcon));
          ctx.slots.inject('plugins.bundle.config', () => ctx.slots.register({
            name: 'plugins.bundle.config',
            key: PACKAGE_ID,
            locale: LOCALE_NAMESPACE,
          }, NoSettingsNotice));
        },
      };
    },
  });
}());
