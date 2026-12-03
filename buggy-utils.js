export function getDramas(series) {
    return series.filter(show => show.genre === "Drama");
}


export function getEpisodeById(season, id) {
    return season.episodes.find(
        episode => episode.id === Number(id)
    );
}
export function addEpisodeToFirstSeason(show, episode) {
    return {
        ...show,
        seasons: show.seasons.map((season, index) =>
            index === 0
                ? {
                    ...season,
                    episodes: [...season.episodes, episode]
                }
                : season
        )
    };
}