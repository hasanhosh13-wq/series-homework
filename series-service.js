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