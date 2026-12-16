/**
 * Homepage photo wall data (kept separate from UI).
 * Swap/add files in public/assets/homepage/ and list them here.
 * Order is the alternating sequence Blue → Pink → Blue → Pink …
 */
export type PhotoTheme = 'blue' | 'pink'

export interface WallPhoto {
  id: string
  src: string
  theme: PhotoTheme
  /** keeps faces in frame when the tile is cropped (object-position) */
  focus: string
}

const f = (theme: PhotoTheme, n: number): WallPhoto => ({
  id: `${theme}-0${n}`,
  src: `/assets/homepage/${theme}-0${n}.webp`,
  theme,
  focus: '50% 24%',
})

export const wallPhotos: WallPhoto[] = [1, 2, 3, 4, 5].flatMap((n) => [f('blue', n), f('pink', n)])

/** Tile aspect ratios (w/h) cycled for a little size variation. All are portrait. */
export const tileRatios = [9 / 16, 3 / 4, 9 / 16, 4 / 5, 9 / 17, 3 / 4]
