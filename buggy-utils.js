export function getDramas(series) {
    return series.filter(show => show.genre === "Drama");
}


export function getEpisodeById(season, id) {
    return season.episodes.find(
        episode => episode.id === Number(id)
    );
}
export const addEpisodeToFirstSeason = (show, episode) => {
  const firstSeason = show.seasons[0];
  firstSeason.episodes.push(episode);
  return { ...show };
};