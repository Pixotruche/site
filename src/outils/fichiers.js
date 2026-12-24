// Toutes les photos et vidéos du site, retrouvées par leur chemin.
const photos = import.meta.glob(['/src/images/**/*.{jpg,png}', '/src/pieces/**/*.{jpg,png}'], {
  eager: true,
  import: 'default',
});
const videos = import.meta.glob('/src/pieces/**/*.mp4', { eager: true, import: 'default', query: '?url' });

/** « galerie/03.jpg » se trouve dans src/images/, « pieces/10/10-1.jpg » dans src/pieces/. */
export function trouverPhoto(chemin) {
  const photo = photos[`/src/images/${chemin}`] ?? photos[`/src/${chemin}`];
  if (!photo) throw new Error(`Photo introuvable : ${chemin} (vérifiez le nom du fichier et les majuscules)`);
  return photo;
}

export function trouverVideo(chemin) {
  const video = videos[`/src/${chemin}`];
  if (!video) throw new Error(`Vidéo introuvable : ${chemin} (vérifiez le nom du fichier et les majuscules)`);
  return video;
}

/** Image fixe affichée avant la vidéo : 10.mp4 → 10-poster.jpg. Elle est facultative. */
export function trouverPoster(chemin) {
  return photos[`/src/${chemin.replace('.mp4', '-poster.jpg')}`];
}
