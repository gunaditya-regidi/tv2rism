class EpisodeItem {
  final String title;
  final String videoId;
  final String duration;
  final String? description;
  const EpisodeItem({
    required this.title,
    required this.videoId,
    required this.duration,
    this.description,
  });
}

class WebSeriesModel {
  final String id;
  final String title;
  final String description;
  final List<String> genre;
  final String year;
  final bool featured;
  final List<EpisodeItem> episodes;
  const WebSeriesModel({
    required this.id,
    required this.title,
    required this.description,
    required this.genre,
    required this.year,
    required this.featured,
    required this.episodes,
  });
}
