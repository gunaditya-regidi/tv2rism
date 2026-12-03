import 'channel_videos_data.dart';

class EpisodeItem {
  final String title;
  final String videoId;
  final String duration;
  const EpisodeItem({required this.title, required this.videoId, required this.duration});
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

const List<WebSeriesModel> ottSeriesList = [
  WebSeriesModel(
    id: '0',
    title: 'DIGITAL VIDEOS, TV2RISM, VTTF - Official Showcase',
    description: 'The definitive showcase of TV2RISM AI & Digital Videos: Your single stop for branding, tourism promotion, cinematic drone filmmaking, and regional cultural storytelling.',
    genre: ['Tourism', 'Originals', 'Branding', 'Cinematography'],
    year: '2024-2027',
    featured: true,
    episodes: [
      EpisodeItem(title: 'Official Digital Videos Showcase', videoId: 'Dqzejzxim9I', duration: ''),
    ],
  ),
  WebSeriesModel(
    id: '1',
    title: 'AI Powered Songs',
    description: 'Cutting-edge AI-generated devotional and cultural songs powered by Digital Videos AI Labs. A groundbreaking fusion of artificial intelligence and the timeless richness of Telugu tradition.',
    genre: ['AI Songs', 'Music', 'Cultural'],
    year: '2023',
    featured: true,
    episodes: [
      EpisodeItem(title: 'Chandanotsavam', videoId: 'fcLSGkrGAgg', duration: ''),
      EpisodeItem(title: 'Jeeva Vaividyam', videoId: '2VB5JE8Io3M', duration: ''),
      EpisodeItem(title: 'Meelo Nenu Anthem', videoId: 'RdyIOBxy4LQ', duration: ''),
      EpisodeItem(title: 'Sannidhanam Anthem', videoId: 'DCD8yX0cXFQ', duration: ''),
      EpisodeItem(title: 'Namo Vasavi', videoId: 'QD3z5FJvNlo', duration: ''),
      EpisodeItem(title: 'Modakondamma Jathara', videoId: 'szffYtOWjHs', duration: ''),
      EpisodeItem(title: 'VVIP Anthem', videoId: 'CzVHVOzGLzE', duration: ''),
      EpisodeItem(title: 'Samajam Kosam Anthem', videoId: 'fP_clv_XVgw', duration: ''),
    ],
  ),
  WebSeriesModel(
    id: '2',
    title: 'Meelo Nenu - Season 1',
    description: 'An inspiring talk show where everyday Telugu people share their extraordinary journeys of resilience, ambition, and hope. A groundbreaking regional series capturing the true spirit of Andhra.',
    genre: ['Web Series', 'Talk Show', 'Drama'],
    year: '2022',
    featured: true,
    episodes: [
      EpisodeItem(title: 'Episode 1', videoId: 'n8f29xq1JDA', duration: ''),
      EpisodeItem(title: 'Episode 2', videoId: 'YEIGA6UWAYw', duration: ''),
      EpisodeItem(title: 'Episode 3', videoId: 'Y7x_d6GCxHQ', duration: ''),
      EpisodeItem(title: 'Episode 4', videoId: 'gpd_sgg7O8s', duration: ''),
      EpisodeItem(title: 'Episode 5', videoId: 'HKS9V1f6fJ8', duration: ''),
      EpisodeItem(title: 'Episode 6', videoId: 'cogdkn__kcc', duration: ''),
      EpisodeItem(title: 'Episode 7', videoId: 'ebXuyce9Cj8', duration: ''),
      EpisodeItem(title: 'Episode 8', videoId: '_4AHQIvzGlc', duration: ''),
      EpisodeItem(title: 'Episode 9', videoId: 'BlDCMonBrAY', duration: ''),
      EpisodeItem(title: 'Episode 10', videoId: 'v1_pjOrb7y4', duration: ''),
      EpisodeItem(title: 'Episode 11', videoId: '5YU27QkRARU', duration: ''),
      EpisodeItem(title: 'Episode 12', videoId: 'uoLCoFWwGJ4', duration: ''),
      EpisodeItem(title: 'Episode 13', videoId: '9qnCWc747Cw', duration: ''),
      EpisodeItem(title: 'Episode 14', videoId: 'W35OhPUQTvI', duration: ''),
      EpisodeItem(title: 'Episode 15', videoId: '3rnbzCh0hUs', duration: ''),
      EpisodeItem(title: 'Episode 16', videoId: 'xcJpbO810zs', duration: ''),
      EpisodeItem(title: 'Episode 17', videoId: 'VkmL-5JgEkc', duration: ''),
      EpisodeItem(title: 'Episode 18', videoId: 'DEiH77tk-7g', duration: ''),
    ],
  ),
  WebSeriesModel(
    id: '3',
    title: 'Meelo Nenu - Season 2',
    description: 'The acclaimed talk show returns with Season 2 â€” featuring even more inspiring stories, deeper conversations, and compelling voices from the heart of Telugu society.',
    genre: ['Web Series', 'Talk Show', 'Drama'],
    year: '2023',
    featured: false,
    episodes: [
      EpisodeItem(title: 'Episode 1', videoId: '4hEhttAceF8', duration: ''),
      EpisodeItem(title: 'Episode 2', videoId: 'QzCVA-Y_Zoo', duration: ''),
      EpisodeItem(title: 'Episode 3', videoId: 'TVIqndgf4JA', duration: ''),
      EpisodeItem(title: 'Episode 4', videoId: 'L7_SdZCf6d8', duration: ''),
      EpisodeItem(title: 'Episode 5', videoId: 'yYTPvLkzClQ', duration: ''),
      EpisodeItem(title: 'Episode 6', videoId: '0WOjdHAK78A', duration: ''),
      EpisodeItem(title: 'Episode 7', videoId: '01YnhbdZyig', duration: ''),
      EpisodeItem(title: 'Episode 8', videoId: 'qOJuT-oBRfM', duration: ''),
      EpisodeItem(title: 'Episode 9', videoId: 'a4au8TNQsJU', duration: ''),
      EpisodeItem(title: 'Episode 10', videoId: 'xB8VB6LVthA', duration: ''),
    ],
  ),
  WebSeriesModel(
    id: '4',
    title: 'Samajam Kosam - Season 1',
    description: 'A powerful social awareness series shining a light on community struggles, civic responsibility, and the everyday heroes driving positive change in Telugu society.',
    genre: ['Web Series', 'Drama', 'Social'],
    year: '2022',
    featured: false,
    episodes: [
      EpisodeItem(title: 'Episode 1', videoId: 'CtBkLHjRXig', duration: ''),
      EpisodeItem(title: 'Episode 2', videoId: 'h8dTxqlt2rw', duration: ''),
      EpisodeItem(title: 'Episode 3', videoId: 'Iu8vy94JdIs', duration: ''),
      EpisodeItem(title: 'Episode 4', videoId: 's7N1lZ9pAc8', duration: ''),
      EpisodeItem(title: 'Episode 5', videoId: 'DAtlvYayn3s', duration: ''),
      EpisodeItem(title: 'Episode 6', videoId: '2jiYIAlV8D0', duration: ''),
      EpisodeItem(title: 'Episode 7', videoId: 'HRWP-FJ2b4I', duration: ''),
    ],
  ),
  WebSeriesModel(
    id: '5',
    title: 'Samajam Kosam - Season 2',
    description: 'The social awareness series continues with powerful new stories and episodes exploring the evolving landscape of communities and the change-makers within them.',
    genre: ['Web Series', 'Drama', 'Social'],
    year: '2023',
    featured: false,
    episodes: [
      EpisodeItem(title: 'Episode 1', videoId: 'W835AAb2Gzk', duration: ''),
    ],
  ),
  WebSeriesModel(
    id: '6',
    title: 'Sannidhanam - Season 1',
    description: 'A divine spiritual journey through sacred temples, ancient rituals, and timeless traditions â€” bringing the rich cultural and devotional heritage of Andhra Pradesh to life on screen.',
    genre: ['Devotional', 'Cultural', 'Spiritual'],
    year: '2023',
    featured: true,
    episodes: [
      EpisodeItem(title: 'Episode 1', videoId: 'cK2zsye3nP8', duration: ''),
      EpisodeItem(title: 'Episode 2', videoId: 'sv_sZCgd9Kk', duration: ''),
      EpisodeItem(title: 'Episode 3', videoId: 'WiEeTVEjtJY', duration: ''),
      EpisodeItem(title: 'Episode 4', videoId: 'uVvXogfhhNA', duration: ''),
      EpisodeItem(title: 'Episode 5', videoId: 'n2RH7eKmnsg', duration: ''),
      EpisodeItem(title: 'Episode 6', videoId: 'sDxzyl90uPs', duration: ''),
      EpisodeItem(title: 'Special Episode', videoId: 'btEsP7J5paA', duration: ''),
    ],
  ),
  WebSeriesModel(
    id: '7',
    title: 'Mana Town Lo - Season 1',
    description: 'A lighthearted and hilarious comedy series capturing the wonderfully quirky characters, absurd situations, and heartwarming daily life of a vibrant Telugu town.',
    genre: ['Web Series', 'Comedy'],
    year: '2023',
    featured: true,
    episodes: [
      EpisodeItem(title: 'Episode 2', videoId: '9dJrDKKpqWg', duration: ''),
      EpisodeItem(title: 'Episode 3', videoId: '_zvSJzyYKcI', duration: ''),
      EpisodeItem(title: 'Episode 4', videoId: 'oVVcQMB8GMI', duration: ''),
      EpisodeItem(title: 'Episode 5', videoId: 'cofUnx95vrg', duration: ''),
      EpisodeItem(title: 'Episode 6', videoId: '4hoZ_nkr8Ao', duration: ''),
    ],
  ),
  WebSeriesModel(
    id: '8',
    title: 'Vedika - Season 1',
    description: 'A compelling drama series exploring the lives, struggles, and strengths of women in contemporary Telugu society â€” told with unflinching authenticity and emotional depth.',
    genre: ['Web Series', 'Drama'],
    year: '2022',
    featured: true,
    episodes: [
      EpisodeItem(title: 'Episode 1', videoId: '9PgyfKaHdS4', duration: ''),
      EpisodeItem(title: 'Episode 2', videoId: 'mhMuGIikxok', duration: ''),
      EpisodeItem(title: 'Episode 3', videoId: '-EJUhu8RRbU', duration: ''),
      EpisodeItem(title: 'Episode 4', videoId: 'FwL1hVTKmCs', duration: ''),
      EpisodeItem(title: 'Episode 5', videoId: 'blKEmHX-FwY', duration: ''),
      EpisodeItem(title: 'Episode 6', videoId: 'CjpbgCZG5DI', duration: ''),
      EpisodeItem(title: 'Episode 7', videoId: 'CjpbgCZG5DI', duration: ''),
      EpisodeItem(title: 'Episode 8', videoId: 'RWCpB_bdHXI', duration: ''),
    ],
  ),
  WebSeriesModel(
    id: '9',
    title: 'Siri Siri Muvva - Season 1',
    description: 'A heartwarming and charming romance series following the beautiful, bittersweet journey of young love blossoming in the backdrop of modern Andhra Pradesh.',
    genre: ['Web Series', 'Drama', 'Romance'],
    year: '2022',
    featured: false,
    episodes: [
      EpisodeItem(title: 'Episode 1', videoId: 'BQjBKMjkv1M', duration: ''),
      EpisodeItem(title: 'Episode 2', videoId: 'is5GIwCYVeg', duration: ''),
      EpisodeItem(title: 'Episode 3', videoId: 'tSP4T2EFnkA', duration: ''),
      EpisodeItem(title: 'Episode 4', videoId: 'XoempNOtP1Q', duration: ''),
    ],
  ),
  WebSeriesModel(
    id: '10',
    title: 'Idhi Na Katha - Season 1',
    description: 'Gripping real-life stories told with raw authenticity and emotional honesty â€” celebrating the incredible resilience, courage, and spirit of ordinary Telugu people.',
    genre: ['Web Series', 'Drama'],
    year: '2023',
    featured: false,
    episodes: [
      EpisodeItem(title: 'Episode 1', videoId: 'HIcmHjfOYAo', duration: ''),
      EpisodeItem(title: 'Episode 2', videoId: 'LzspoZAN6Yg', duration: ''),
      EpisodeItem(title: 'Episode 3', videoId: 'qa3mUllMEs0', duration: ''),
      EpisodeItem(title: 'Episode 4', videoId: '-ezonqityJI', duration: ''),
    ],
  ),
  WebSeriesModel(
    id: '11',
    title: 'VVIP - Season 1',
    description: 'A sharp, witty satirical comedy series that takes a hilarious and incisive look at the culture of privilege, power, and the absurdities of social hierarchy.',
    genre: ['Web Series', 'Comedy'],
    year: '2023',
    featured: false,
    episodes: [
      EpisodeItem(title: 'Episode 1', videoId: 'c-WPhKsikkU', duration: ''),
    ],
  ),
  WebSeriesModel(
    id: '12',
    title: 'Andham Hindolam',
    description: 'A soul-stirring musical celebration of the timeless beauty and elegance of Telugu cultural traditions, classical arts, and the harmonious spirit of a rich heritage.',
    genre: ['Music', 'Cultural'],
    year: '2023',
    featured: false,
    episodes: [
      EpisodeItem(title: 'Episode 1', videoId: 'NMrqMKxIMdA', duration: ''),
    ],
  ),
  WebSeriesModel(
    id: '13',
    title: 'TV2RISM Digital Videos — Full Channel Library (416 Videos)',
    description: 'Complete archive of all 416 videos from @tv2rismdigitalvideos on YouTube — including AI Tourism films, devotional specials, interviews, events, awards, and documentaries.',
    genre: ['Originals', 'Tourism', 'AI Songs', 'Devotional', 'Cultural', 'Channel Videos'],
    year: '2017-2027',
    featured: false,
    episodes: channelAllVideos,
  ),
];
