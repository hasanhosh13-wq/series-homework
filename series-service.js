// A1 - החזרת שם הפרק
export function getEpisodeTitle(show, seasonIndex, episodeIndex) {
    return show.seasons[seasonIndex].episodes[episodeIndex].title;
}

// A2 - החזרת מספר העונה האחרונה
export function getLastSeasonNumber(show) {
    if (show.seasons.length === 0) {
        return 0;
    }

    return show.seasons[show.seasons.length - 1].number;
}

// A3 - החזרת שנת העונה הבאה
export function getNextSeasonYear(show) {
    return show.nextSeason?.year ?? "No announcement";
}
// B1 - חיפוש סדרה לפי מזהה
export function getById(series, id) {
    return series.find(show => show.id === id);
}

// B2 - מספר העונות של כל סדרה
export function getSeasonsCount(series) {
    return series.map(show => ({
        title: show.title,
        seasons: show.seasons.length
    }));
}

// B3 - בדיקת דירוג הפרקים
export function hasTopEpisode(show, minRating) {
    return show.seasons.some(season =>
        season.episodes.some(episode =>
            episode.rating >= minRating
        )
    );
}

// B4 - שמות היוצרים לפי מדינה
export function getCreatorsFrom(series, country) {
    return series
        .filter(show => show.creator.country === country)
        .map(show => show.creator.name);
}

// B5 - מיון לפי שנת התחלה
export function sortByStartYear(series) {
    return [...series].sort(
        (a, b) => a.startYear - b.startYear
    );
}
// Part C

// C1 - שינוי שם סדרה
export function renameSeries(series, id, newTitle) {
    return series.map(show =>
        show.id === id
            ? { ...show, title: newTitle }
            : show
    );
}

// C2 - הוספת עונה
export function addSeason(series, showId, season) {
    return series.map(show =>
        show.id === showId
            ? { ...show, seasons: [...show.seasons, season] }
            : show
    );
}

// C3 - הוספת פרק
export function addEpisode(series, showId, seasonNumber, episode) {
    return series.map(show =>
        show.id === showId
            ? {
                ...show,
                seasons: show.seasons.map(season =>
                    season.number === seasonNumber
                        ? {
                            ...season,
                            episodes: [...season.episodes, episode]
                        }
                        : season
                )
            }
            : show
    );
}