// dashboardConfig.js
export const getDashboardConfig = (allTracks) => [
  {
    id: "weekly-top",
    title: "Weekly Top",
    highlight: "Songs",
    variant: "square", // Tells the component to render standard square cards
    data: allTracks.slice(0, 5).map((t) => ({
      title: t.track_name,
      subtitle: t.artist_name,
      image: t.cover_image,
    })),
  },
  {
    id: "trending-songs",
    title: "Trending",
    highlight: "Songs",
    variant: "table", // Tells the component to render the table view
    data: allTracks.slice(0, 7).map((t) => ({
      title: t.track_name,
      subtitle: t.artist_name,
      album: t.album_name,
      image: t.cover_image,
      duration: "3:20",
    })),
  },
  {
    id: "popular-artists",
    title: "Popular",
    highlight: "Artists",
    variant: "circle", // Tells the component to render circular cards
    data: [...new Set(allTracks.map((t) => t.artist_name))]
      .slice(0, 6)
      .map((name) => ({
        title: name,
        image: allTracks.find((t) => t.artist_name === name)?.cover_image,
      })),
  },
  {
    id: "music-videos",
    title: "Music",
    highlight: "Video",
    variant: "wide", // Tells the component to render 16:9 widescreen cards
    data: allTracks.slice(0, 3).map((t) => ({
      title: t.track_name,
      subtitle: t.artist_name,
      extra: "3M views",
      image: t.cover_image,
    })),
  },
  {
    id: "mood-playlist",
    title: "Mood",
    highlight: "Playlist",
    variant: "banner", // Tells the component to render banner text-overlay cards
    data: [...new Set(allTracks.map((t) => t.genre))]
      .slice(0, 5)
      .map((genre) => ({
        title: `${genre} Songs`,
        image: allTracks.find((t) => t.genre === genre)?.cover_image,
      })),
  },
];
