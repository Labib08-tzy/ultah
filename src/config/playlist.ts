import type { Track } from '../types'

/**
 * AUDIO
 * -------------------------------------------------------------
 * The music files are NOT included (they are copyrighted). Put your own
 * legally obtained files in these exact paths, or change `src` below:
 *
 *   public/audio/birthday/18.mp3
 *   public/audio/playlist/01-futile-devices.mp3
 *   public/audio/playlist/02-wet-the-bed.mp3
 *   public/audio/playlist/03-shut-it-down.mp3
 *   public/audio/playlist/04-birthday-sex.mp3
 *   public/audio/playlist/05-sex-with-me.mp3
 *
 * Until a file exists the player shows a clear "audio file not found"
 * message instead of breaking. Artwork: replace the files in
 * public/assets/music-artwork/ with the official covers you own.
 */

/**
 * MAIN SONG — starts when she presses the envelope (the first tap on the site,
 * browsers do not allow autoplay) and loops. It stops automatically as soon as
 * any other song is played (the "18" player in Gift, or the Playlist page).
 */
export const mainSong: Track = {
  id: 'main-somebody-to-you',
  title: 'Somebody To You',
  artist: 'The Vamps',
  audioPath: '/audio/main/somebody-to-you.mp3',
  artwork: '/assets/music-artwork/18.svg',
  loop: true,
}

/** Special birthday song (also played under the bouquet in the Gift page) */
export const birthdaySong: Track = {
  id: 'birthday-18',
  title: '18',
  artist: 'One Direction',
  album: 'Four',
  audioPath: '/audio/birthday/18.mp3',
  artwork: '/assets/music-artwork/18.jpg',
  note: 'Because loving you still feels just as exciting as day one.',
}

/** Playlist page */
export const playlist: Track[] = [
  {
    id: 'p1',
    title: 'Futile Devices',
    artist: 'Sufjan Stevens (Doveman Remix)',
    album: 'The Age of Adz',
    audioPath: '/audio/playlist/01-futile-devices.mp3',
    artwork: '/assets/music-artwork/01-futile-devices.jpg',
    note: 'For the quiet moments when words are not enough.',
  },
  {
    id: 'p2',
    title: 'Wet the Bed',
    artist: 'Chris Brown ft. Ludacris',
    album: 'F.A.M.E.',
    audioPath: '/audio/playlist/02-wet-the-bed.mp3',
    artwork: '/assets/music-artwork/02-wet-the-bed.jpg',
    note: 'Late-night energy that always reminds me of you.',
  },
  {
    id: 'p3',
    title: 'Shut It Down',
    // There are two famous songs with this title. This is the Drake one
    // (Thank Me Later). For the Pitbull ft. Akon song (Rebelution) change
    // the artist/album here and use that audio file.
    artist: 'Drake ft. The-Dream',
    album: 'Thank Me Later',
    audioPath: '/audio/playlist/03-shut-it-down.mp3',
    artwork: '/assets/music-artwork/03-shut-it-down.jpg',
    note: 'Every room feels different the moment you walk in.',
  },
  {
    id: 'p4',
    title: 'Birthday Sex',
    artist: 'Jace',
    album: 'Birthday Sex',
    audioPath: '/audio/playlist/04-birthday-sex.mp3',
    artwork: '/assets/music-artwork/04-birthday-sex.jpg',
    note: 'A little birthday mood just for celebrating you tonight.',
  },
  {
    id: 'p5',
    title: 'Sex With Me',
    artist: 'Rihanna',
    album: 'Anti (Deluxe)',
    audioPath: '/audio/playlist/05-sex-with-me.mp3',
    artwork: '/assets/music-artwork/05-sex-with-me.jpg',
    note: 'Unapologetically confident — just like you.',
  },
]
