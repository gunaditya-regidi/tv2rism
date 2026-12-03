import 'dart:async';
import 'package:flutter/material.dart';
import 'package:webview_flutter/webview_flutter.dart';
import 'package:url_launcher/url_launcher.dart';
import 'data/ott_data.dart';
import 'data/shorts_data.dart';

void main() {
  WidgetsFlutterBinding.ensureInitialized();
  runApp(const Tv2rismOttApp());
}

class HeritageColors {
  static const Color sandBg = Color(0xFFF7EEDF);
  static const Color creamCard = Color(0xFFFDFAF3);
  static const Color deepTeak = Color(0xFF3A1300);
  static const Color darkEspresso = Color(0xFF200700);
  static const Color gold = Color(0xFFCAA051);
  static const Color brightGold = Color(0xFFFED777);
  static const Color rust = Color(0xFF802502);
  static const Color warmAmber = Color(0xFFB86205);
  static const Color textDark = Color(0xFF381306);
  static const Color textMuted = Color(0xFF6D4428);
}

class Tv2rismOttApp extends StatelessWidget {
  const Tv2rismOttApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'TV2RISM AI OTT',
      debugShowCheckedModeBanner: false,
      theme: ThemeData(
        scaffoldBackgroundColor: HeritageColors.sandBg,
        colorScheme: ColorScheme.fromSeed(
          seedColor: HeritageColors.rust,
          surface: HeritageColors.sandBg,
        ),
        useMaterial3: true,
      ),
      home: const AppRootScreen(),
    );
  }
}

class AppRootScreen extends StatefulWidget {
  const AppRootScreen({super.key});

  @override
  State<AppRootScreen> createState() => _AppRootScreenState();
}

class _AppRootScreenState extends State<AppRootScreen> {
  bool _showIntro = true;
  int _introPage = 0;
  int _currentTab = 0;

  @override
  Widget build(BuildContext context) {
    if (_showIntro) {
      return IntroOnboardingScreen(
        currentIndex: _introPage,
        onPageChanged: (i) => setState(() => _introPage = i),
        onFinish: () => setState(() => _showIntro = false),
      );
    }

    return Scaffold(
      appBar: AppBar(
        backgroundColor: HeritageColors.deepTeak,
        foregroundColor: HeritageColors.brightGold,
        elevation: 2,
        titleSpacing: 12,
        title: Row(
          children: [
            ClipRRect(
              borderRadius: BorderRadius.circular(8),
              child: Image.asset('assets/images/crest_logo.png', width: 32, height: 32, fit: BoxFit.cover),
            ),
            const SizedBox(width: 10),
            const Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  'TV2RISM AI OTT',
                  style: TextStyle(
                    fontSize: 16,
                    fontWeight: FontWeight.w900,
                    color: Colors.white,
                    letterSpacing: 0.4,
                  ),
                ),
                Text(
                  'Cinema, Culture & AI Tourism',
                  style: TextStyle(fontSize: 10, color: HeritageColors.brightGold),
                ),
              ],
            ),
          ],
        ),
        actions: [
          TextButton.icon(
            onPressed: () => setState(() {
              _introPage = 0;
              _showIntro = true;
            }),
            icon: const Icon(Icons.auto_awesome, size: 15, color: HeritageColors.brightGold),
            label: const Text('Intro', style: TextStyle(color: HeritageColors.brightGold, fontSize: 12)),
          ),
        ],
      ),
      body: IndexedStack(
        index: _currentTab,
        children: const [
          OttTabScreen(),
          ShortsTabScreen(),
          HomeTabScreen(),
          CsrGalleryTabScreen(),
          ContactTabScreen(),
        ],
      ),
      bottomNavigationBar: Container(
        decoration: const BoxDecoration(
          color: HeritageColors.deepTeak,
          border: Border(top: BorderSide(color: HeritageColors.gold, width: 2)),
        ),
        child: BottomNavigationBar(
          currentIndex: _currentTab,
          onTap: (idx) => setState(() => _currentTab = idx),
          type: BottomNavigationBarType.fixed,
          backgroundColor: HeritageColors.deepTeak,
          selectedItemColor: HeritageColors.brightGold,
          unselectedItemColor: const Color(0xFFE5D2B5),
          selectedFontSize: 11,
          unselectedFontSize: 10,
          items: const [
            BottomNavigationBarItem(icon: Icon(Icons.live_tv_rounded), label: 'OTT'),
            BottomNavigationBarItem(icon: Icon(Icons.play_circle_fill), label: 'Shorts'),
            BottomNavigationBarItem(icon: Icon(Icons.home_rounded), label: 'Home'),
            BottomNavigationBarItem(icon: Icon(Icons.volunteer_activism), label: 'CSR & Gallery'),
            BottomNavigationBarItem(icon: Icon(Icons.phone_in_talk), label: 'Contact'),
          ],
        ),
      ),
    );
  }
}

/* ============================================================================
 * 1. 3-SLIDE APP INTRO ONBOARDING
 * ============================================================================ */
class IntroOnboardingScreen extends StatelessWidget {
  final int currentIndex;
  final ValueChanged<int> onPageChanged;
  final VoidCallback onFinish;

  const IntroOnboardingScreen({
    super.key,
    required this.currentIndex,
    required this.onPageChanged,
    required this.onFinish,
  });

  static const _slides = [
    (
      badge: 'Welcome to TV2RISM AI',
      title: 'Cinema, Culture & AI Tourism',
      subtitle: 'Stream 4K tourism documentaries, AI films, devotional specials, and original web series.',
      bg: 'assets/images/bg_ott.jpg',
      icon: Icons.live_tv_rounded,
    ),
    (
      badge: '25+ Years • 8-Time State Awardee',
      title: '4K Originals, Shorts & VTTF CSR',
      subtitle: 'Watch 416+ channel videos, YouTube Shorts, and explore “Krishnam Vande Jagadgurum”.',
      bg: 'assets/images/bg_temple.jpg',
      icon: Icons.emoji_events,
    ),
  ];

  @override
  Widget build(BuildContext context) {
    final slide = _slides[currentIndex];
    return Scaffold(
      body: Stack(
        fit: StackFit.expand,
        children: [
          Image.asset(slide.bg, fit: BoxFit.cover),
          Container(
            decoration: const BoxDecoration(
              gradient: LinearGradient(
                begin: Alignment.topCenter,
                end: Alignment.bottomCenter,
                colors: [Color(0x99180701), Color(0xDF230B01), Color(0xF5140500)],
              ),
            ),
          ),
          SafeArea(
            child: Column(
              children: [
                Padding(
                  padding: const EdgeInsets.fromLTRB(20, 14, 20, 8),
                  child: Row(
                    mainAxisAlignment: MainAxisAlignment.spaceBetween,
                    children: [
                      Row(
                        children: [
                          ClipRRect(
                            borderRadius: BorderRadius.circular(10),
                            child: Image.asset('assets/images/crest_logo.png', width: 38, height: 38),
                          ),
                          const SizedBox(width: 10),
                          const Text(
                            'TV2RISM AI',
                            style: TextStyle(
                              color: HeritageColors.brightGold,
                              fontWeight: FontWeight.w900,
                              fontSize: 16,
                              letterSpacing: 1.2,
                            ),
                          ),
                        ],
                      ),
                      TextButton(
                        onPressed: onFinish,
                        child: const Text('Skip', style: TextStyle(color: Colors.white, fontWeight: FontWeight.bold)),
                      ),
                    ],
                  ),
                ),
                const Spacer(),
                // Full-width landscape banner above the icon for both slides
                Container(
                  width: double.infinity,
                  decoration: const BoxDecoration(
                    border: Border.symmetric(
                      horizontal: BorderSide(color: HeritageColors.brightGold, width: 1.5),
                    ),
                    boxShadow: [BoxShadow(color: Colors.black54, blurRadius: 14)],
                  ),
                  child: AspectRatio(
                    aspectRatio: 16 / 9,
                    child: Image.asset(
                      'assets/images/intro_banner.jpg',
                      width: double.infinity,
                      fit: BoxFit.cover,
                    ),
                  ),
                ),
                const SizedBox(height: 18),
                Padding(
                  padding: const EdgeInsets.symmetric(horizontal: 24),
                  child: Column(
                    children: [
                      Container(
                        width: 64,
                        height: 64,
                        decoration: BoxDecoration(
                          gradient: const LinearGradient(colors: [HeritageColors.gold, HeritageColors.rust]),
                          borderRadius: BorderRadius.circular(18),
                          border: Border.all(color: HeritageColors.brightGold, width: 2),
                        ),
                        child: Icon(slide.icon, color: Colors.white, size: 34),
                      ),
                      const SizedBox(height: 14),
                      Container(
                        padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 6),
                        decoration: BoxDecoration(
                          color: HeritageColors.rust,
                          borderRadius: BorderRadius.circular(30),
                          border: Border.all(color: HeritageColors.brightGold),
                        ),
                        child: Text(
                          slide.badge.toUpperCase(),
                          style: const TextStyle(color: HeritageColors.brightGold, fontSize: 11, fontWeight: FontWeight.w800),
                        ),
                      ),
                      const SizedBox(height: 12),
                      Text(
                        slide.title,
                        textAlign: TextAlign.center,
                        style: const TextStyle(color: Colors.white, fontSize: 25, fontWeight: FontWeight.w900, height: 1.2),
                      ),
                      const SizedBox(height: 10),
                      Text(
                        slide.subtitle,
                        textAlign: TextAlign.center,
                        style: const TextStyle(color: Color(0xFFFAEFE1), fontSize: 13.5, height: 1.45),
                      ),
                    ],
                  ),
                ),
                const Spacer(),
                Padding(
                  padding: const EdgeInsets.fromLTRB(24, 8, 24, 20),
                  child: Column(
                    children: [
                      Row(
                        mainAxisAlignment: MainAxisAlignment.center,
                        children: List.generate(_slides.length, (idx) {
                          final active = idx == currentIndex;
                          return GestureDetector(
                            onTap: () => onPageChanged(idx),
                            child: AnimatedContainer(
                              duration: const Duration(milliseconds: 250),
                              margin: const EdgeInsets.symmetric(horizontal: 4),
                              height: 8,
                              width: active ? 28 : 8,
                              decoration: BoxDecoration(
                                color: active ? HeritageColors.brightGold : Colors.white38,
                                borderRadius: BorderRadius.circular(10),
                              ),
                            ),
                          );
                        }),
                      ),
                      const SizedBox(height: 16),
                      SizedBox(
                        width: double.infinity,
                        child: ElevatedButton.icon(
                          onPressed: () {
                            if (currentIndex < _slides.length - 1) {
                              onPageChanged(currentIndex + 1);
                            } else {
                              onFinish();
                            }
                          },
                          style: ElevatedButton.styleFrom(
                            backgroundColor: HeritageColors.warmAmber,
                            foregroundColor: Colors.white,
                            padding: const EdgeInsets.symmetric(vertical: 15),
                            shape: RoundedRectangleBorder(
                              borderRadius: BorderRadius.circular(30),
                              side: const BorderSide(color: HeritageColors.brightGold, width: 1.5),
                            ),
                          ),
                          icon: const Icon(Icons.arrow_forward_rounded, color: HeritageColors.brightGold),
                          label: Text(
                            currentIndex < _slides.length - 1 ? 'Next Slide' : 'Start Watching OTT',
                            style: const TextStyle(fontSize: 15, fontWeight: FontWeight.w800),
                          ),
                        ),
                      ),
                    ],
                  ),
                ),
              ],
            ),
          ),
        ],
      ),
    );
  }
}

/* ============================================================================
 * 2. IN-APP YOUTUBE PLAYER MODAL (WITH VIDEO DESCRIPTION)
 * ============================================================================ */
void openVideoPlayerModal(
  BuildContext context, {
  required String videoId,
  required String title,
  required String description,
  String? seriesTitle,
}) {
  showModalBottomSheet(
    context: context,
    isScrollControlled: true,
    backgroundColor: HeritageColors.creamCard,
    shape: const RoundedRectangleBorder(
      borderRadius: BorderRadius.vertical(top: Radius.circular(24)),
      side: BorderSide(color: HeritageColors.gold, width: 2),
    ),
    builder: (ctx) => _VideoPlayerSheet(
      videoId: videoId,
      title: title,
      description: description,
      seriesTitle: seriesTitle,
    ),
  );
}

class _VideoPlayerSheet extends StatefulWidget {
  final String videoId;
  final String title;
  final String description;
  final String? seriesTitle;

  const _VideoPlayerSheet({
    required this.videoId,
    required this.title,
    required this.description,
    this.seriesTitle,
  });

  @override
  State<_VideoPlayerSheet> createState() => _VideoPlayerSheetState();
}

class _VideoPlayerSheetState extends State<_VideoPlayerSheet> {
  late final WebViewController _controller;

  @override
  void initState() {
    super.initState();
    _controller = WebViewController()
      ..setJavaScriptMode(JavaScriptMode.unrestricted)
      ..loadRequest(Uri.parse('https://www.youtube.com/embed/${widget.videoId}?autoplay=1&rel=0'));
  }

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: EdgeInsets.only(bottom: MediaQuery.of(context).viewInsets.bottom),
      child: Column(
        mainAxisSize: MainAxisSize.min,
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Container(
            padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 12),
            decoration: const BoxDecoration(
              color: HeritageColors.deepTeak,
              borderRadius: BorderRadius.vertical(top: Radius.circular(22)),
            ),
            child: Row(
              children: [
                Expanded(
                  child: Text(
                    widget.title,
                    maxLines: 1,
                    overflow: TextOverflow.ellipsis,
                    style: const TextStyle(color: HeritageColors.brightGold, fontWeight: FontWeight.w800, fontSize: 14),
                  ),
                ),
                IconButton(
                  onPressed: () => Navigator.pop(context),
                  icon: const Icon(Icons.close, color: Colors.white),
                ),
              ],
            ),
          ),
          AspectRatio(
            aspectRatio: 16 / 9,
            child: WebViewWidget(controller: _controller),
          ),
          Padding(
            padding: const EdgeInsets.all(16),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                if (widget.seriesTitle != null)
                  Container(
                    margin: const EdgeInsets.only(bottom: 8),
                    padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 4),
                    decoration: BoxDecoration(
                      color: const Color(0xFFFAEED8),
                      borderRadius: BorderRadius.circular(20),
                      border: Border.all(color: HeritageColors.gold),
                    ),
                    child: Text(
                      widget.seriesTitle!.toUpperCase(),
                      style: const TextStyle(fontSize: 10, fontWeight: FontWeight.w800, color: HeritageColors.rust),
                    ),
                  ),
                Text(
                  widget.title,
                  style: const TextStyle(fontSize: 16, fontWeight: FontWeight.w900, color: HeritageColors.textDark),
                ),
                const SizedBox(height: 8),
                ConstrainedBox(
                  constraints: const BoxConstraints(maxHeight: 150),
                  child: SingleChildScrollView(
                    child: Text(
                      widget.description,
                      style: const TextStyle(fontSize: 13, height: 1.5, color: HeritageColors.textMuted),
                    ),
                  ),
                ),
                const SizedBox(height: 12),
                SizedBox(
                  width: double.infinity,
                  child: OutlinedButton.icon(
                    onPressed: () => launchUrl(
                      Uri.parse('https://www.youtube.com/watch?v=${widget.videoId}'),
                      mode: LaunchMode.externalApplication,
                    ),
                    icon: const Icon(Icons.open_in_new, size: 16),
                    label: const Text('Watch on YouTube App'),
                  ),
                ),
              ],
            ),
          ),
        ],
      ),
    );
  }
}

/* ============================================================================
 * 3. OTT TAB (PRIMARY FOCUS)
 * ============================================================================ */
class OttTabScreen extends StatefulWidget {
  const OttTabScreen({super.key});

  @override
  State<OttTabScreen> createState() => _OttTabScreenState();
}

class _OttTabScreenState extends State<OttTabScreen> {
  String _selectedGenre = 'All';
  String _search = '';
  int _heroSlide = 0;
  Timer? _timer;

  static const _genres = ['All', 'Channel Videos', 'Tourism', 'Originals', 'Web Series', 'AI Songs', 'Devotional', 'Cultural'];

  List<WebSeriesModel> get _featured => ottSeriesList.where((s) => s.featured).toList();

  @override
  void initState() {
    super.initState();
    _timer = Timer.periodic(const Duration(seconds: 5), (_) {
      if (!mounted || _featured.isEmpty) return;
      setState(() => _heroSlide = (_heroSlide + 1) % _featured.length);
    });
  }

  @override
  void dispose() {
    _timer?.cancel();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final featured = _featured;
    final currentHero = featured.isNotEmpty ? featured[_heroSlide % featured.length] : ottSeriesList.first;

    final filtered = ottSeriesList.where((s) {
      final genreMatch = _selectedGenre == 'All' ||
          s.genre.any((g) => g.toLowerCase().contains(_selectedGenre.toLowerCase()));
      if (!genreMatch) return false;
      final q = _search.trim().toLowerCase();
      if (q.isEmpty) return true;
      return s.title.toLowerCase().contains(q) ||
          s.description.toLowerCase().contains(q) ||
          s.episodes.any((ep) => ep.title.toLowerCase().contains(q));
    }).toList();

    return ListView(
      children: [
        // Hero Spotlight Banner
        Container(
          decoration: const BoxDecoration(
            image: DecorationImage(image: AssetImage('assets/images/bg_ott.jpg'), fit: BoxFit.cover),
          ),
          child: Container(
            padding: const EdgeInsets.all(16),
            decoration: const BoxDecoration(
              gradient: LinearGradient(
                begin: Alignment.topCenter,
                end: Alignment.bottomCenter,
                colors: [Color(0x99180701), Color(0xEC230B01)],
              ),
            ),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Row(
                  mainAxisAlignment: MainAxisAlignment.spaceBetween,
                  children: [
                    Container(
                      padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 4),
                      decoration: BoxDecoration(
                        color: HeritageColors.rust,
                        borderRadius: BorderRadius.circular(20),
                        border: Border.all(color: HeritageColors.brightGold),
                      ),
                      child: const Text(
                        'FEATURED SPOTLIGHT',
                        style: TextStyle(color: HeritageColors.brightGold, fontSize: 10, fontWeight: FontWeight.w800),
                      ),
                    ),
                    Text('★ ${currentHero.year}', style: const TextStyle(color: HeritageColors.brightGold, fontWeight: FontWeight.bold, fontSize: 12)),
                  ],
                ),
                const SizedBox(height: 10),
                Text(
                  currentHero.title,
                  style: const TextStyle(color: Colors.white, fontSize: 22, fontWeight: FontWeight.w900),
                ),
                const SizedBox(height: 6),
                Text(
                  currentHero.description,
                  maxLines: 2,
                  overflow: TextOverflow.ellipsis,
                  style: const TextStyle(color: Color(0xFFFAEFE1), fontSize: 12, height: 1.4),
                ),
                const SizedBox(height: 12),
                Row(
                  children: [
                    ElevatedButton.icon(
                      onPressed: () {
                        final firstEp = currentHero.episodes.first;
                        openVideoPlayerModal(
                          context,
                          videoId: firstEp.videoId,
                          title: firstEp.title,
                          description: currentHero.description,
                          seriesTitle: currentHero.title,
                        );
                      },
                      style: ElevatedButton.styleFrom(
                        backgroundColor: HeritageColors.warmAmber,
                        foregroundColor: Colors.white,
                        shape: RoundedRectangleBorder(
                          borderRadius: BorderRadius.circular(30),
                          side: const BorderSide(color: HeritageColors.brightGold),
                        ),
                      ),
                      icon: const Icon(Icons.play_arrow_rounded, color: HeritageColors.brightGold),
                      label: const Text('Play Now', style: TextStyle(fontWeight: FontWeight.w800)),
                    ),
                    const Spacer(),
                    Row(
                      children: List.generate(featured.length, (i) {
                        return GestureDetector(
                          onTap: () => setState(() => _heroSlide = i),
                          child: Container(
                            margin: const EdgeInsets.symmetric(horizontal: 3),
                            height: 6,
                            width: i == (_heroSlide % featured.length) ? 18 : 6,
                            decoration: BoxDecoration(
                              color: i == (_heroSlide % featured.length) ? HeritageColors.brightGold : Colors.white38,
                              borderRadius: BorderRadius.circular(6),
                            ),
                          ),
                        );
                      }),
                    ),
                  ],
                ),
              ],
            ),
          ),
        ),

        // Search & Genres
        Padding(
          padding: const EdgeInsets.fromLTRB(14, 14, 14, 8),
          child: TextField(
            onChanged: (v) => setState(() => _search = v),
            decoration: InputDecoration(
              hintText: 'Search videos, temples, Vizag, Araku...',
              hintStyle: const TextStyle(fontSize: 13),
              prefixIcon: const Icon(Icons.search, color: HeritageColors.rust),
              filled: true,
              fillColor: Colors.white,
              contentPadding: const EdgeInsets.symmetric(vertical: 10),
              border: OutlineInputBorder(
                borderRadius: BorderRadius.circular(30),
                borderSide: const BorderSide(color: HeritageColors.gold),
              ),
              enabledBorder: OutlineInputBorder(
                borderRadius: BorderRadius.circular(30),
                borderSide: const BorderSide(color: HeritageColors.gold),
              ),
            ),
          ),
        ),
        SizedBox(
          height: 38,
          child: ListView.separated(
            padding: const EdgeInsets.symmetric(horizontal: 14),
            scrollDirection: Axis.horizontal,
            itemCount: _genres.length,
            separatorBuilder: (_, __) => const SizedBox(width: 8),
            itemBuilder: (_, idx) {
              final g = _genres[idx];
              final active = _selectedGenre == g;
              return ChoiceChip(
                label: Text(g),
                selected: active,
                onSelected: (_) => setState(() => _selectedGenre = g),
                selectedColor: HeritageColors.deepTeak,
                backgroundColor: Colors.white,
                labelStyle: TextStyle(
                  color: active ? HeritageColors.brightGold : HeritageColors.textDark,
                  fontWeight: FontWeight.bold,
                  fontSize: 12,
                ),
                side: BorderSide(color: active ? HeritageColors.brightGold : const Color(0xFFE4CCA8)),
              );
            },
          ),
        ),
        const SizedBox(height: 12),

        // Series Rows
        ...filtered.map((series) => Padding(
              padding: const EdgeInsets.fromLTRB(14, 0, 14, 14),
              child: Container(
                padding: const EdgeInsets.all(12),
                decoration: BoxDecoration(
                  color: HeritageColors.creamCard,
                  borderRadius: BorderRadius.circular(18),
                  border: Border.all(color: HeritageColors.gold),
                ),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Row(
                      mainAxisAlignment: MainAxisAlignment.spaceBetween,
                      children: [
                        Expanded(
                          child: Text(
                            series.title,
                            style: const TextStyle(fontSize: 15, fontWeight: FontWeight.w900, color: HeritageColors.textDark),
                          ),
                        ),
                        Container(
                          padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 3),
                          decoration: BoxDecoration(
                            color: const Color(0xFFFAEED8),
                            borderRadius: BorderRadius.circular(12),
                          ),
                          child: Text(
                            '${series.episodes.length} Videos',
                            style: const TextStyle(fontSize: 10, fontWeight: FontWeight.w800, color: HeritageColors.rust),
                          ),
                        ),
                      ],
                    ),
                    const SizedBox(height: 4),
                    Text(
                      series.description,
                      maxLines: 2,
                      overflow: TextOverflow.ellipsis,
                      style: const TextStyle(fontSize: 11, color: HeritageColors.textMuted),
                    ),
                    const SizedBox(height: 10),
                    SizedBox(
                      height: 146,
                      child: ListView.separated(
                        scrollDirection: Axis.horizontal,
                        itemCount: series.episodes.length,
                        separatorBuilder: (_, __) => const SizedBox(width: 10),
                        itemBuilder: (_, idx) {
                          final ep = series.episodes[idx];
                          return GestureDetector(
                            onTap: () => openVideoPlayerModal(
                              context,
                              videoId: ep.videoId,
                              title: ep.title,
                              description: (ep.description != null && ep.description!.isNotEmpty) ? ep.description! : series.description,
                              seriesTitle: series.title,
                            ),
                            child: Container(
                              width: 162,
                              decoration: BoxDecoration(
                                color: Colors.white,
                                borderRadius: BorderRadius.circular(12),
                                border: Border.all(color: const Color(0xFFEBD8BE)),
                              ),
                              clipBehavior: Clip.antiAlias,
                              child: Column(
                                crossAxisAlignment: CrossAxisAlignment.start,
                                children: [
                                  Stack(
                                    alignment: Alignment.center,
                                    children: [
                                      Image.network(
                                        'https://img.youtube.com/vi/${ep.videoId}/hqdefault.jpg',
                                        height: 92,
                                        width: 162,
                                        fit: BoxFit.cover,
                                        errorBuilder: (_, __, ___) => Container(
                                          height: 92,
                                          width: 162,
                                          color: HeritageColors.darkEspresso,
                                          child: const Icon(Icons.movie, color: HeritageColors.brightGold),
                                        ),
                                      ),
                                      Container(
                                        width: 34,
                                        height: 34,
                                        decoration: BoxDecoration(
                                          color: HeritageColors.rust.withOpacity(0.9),
                                          shape: BoxShape.circle,
                                          border: Border.all(color: HeritageColors.brightGold),
                                        ),
                                        child: const Icon(Icons.play_arrow_rounded, color: HeritageColors.brightGold, size: 22),
                                      ),
                                    ],
                                  ),
                                  Padding(
                                    padding: const EdgeInsets.all(6),
                                    child: Text(
                                      ep.title,
                                      maxLines: 2,
                                      overflow: TextOverflow.ellipsis,
                                      style: const TextStyle(fontSize: 11, fontWeight: FontWeight.w700, color: HeritageColors.textDark),
                                    ),
                                  ),
                                ],
                              ),
                            ),
                          );
                        },
                      ),
                    ),
                  ],
                ),
              ),
            )),
      ],
    );
  }
}

/* ============================================================================
 * 4. SHORTS TAB (ALL 48 YOUTUBE SHORTS FROM @tv2rismdigitalvideos)
 * ============================================================================ */
class ShortsTabScreen extends StatefulWidget {
  const ShortsTabScreen({super.key});

  @override
  State<ShortsTabScreen> createState() => _ShortsTabScreenState();
}

class _ShortsTabScreenState extends State<ShortsTabScreen> {
  int _index = 0;
  late WebViewController _controller;

  @override
  void initState() {
    super.initState();
    _controller = WebViewController()
      ..setJavaScriptMode(JavaScriptMode.unrestricted)
      ..loadRequest(Uri.parse('https://www.youtube.com/embed/${youtubeShorts[_index].videoId}?rel=0&modestbranding=1'));
  }

  void _selectShort(int newIdx) {
    setState(() => _index = newIdx);
    _controller.loadRequest(
      Uri.parse('https://www.youtube.com/embed/${youtubeShorts[newIdx].videoId}?autoplay=1&rel=0&modestbranding=1'),
    );
  }

  @override
  Widget build(BuildContext context) {
    final current = youtubeShorts[_index];
    return Column(
      children: [
        Padding(
          padding: const EdgeInsets.fromLTRB(14, 10, 14, 8),
          child: Row(
            children: [
              const Icon(Icons.play_circle_fill, color: Colors.red, size: 22),
              const SizedBox(width: 8),
              Expanded(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    const Text(
                      'TV2RISM Shorts (@tv2rismdigitalvideos)',
                      style: TextStyle(fontWeight: FontWeight.w900, fontSize: 14, color: HeritageColors.textDark),
                    ),
                    Text(
                      'Short ${_index + 1} of ${youtubeShorts.length}',
                      style: const TextStyle(fontSize: 11, fontWeight: FontWeight.w700, color: HeritageColors.rust),
                    ),
                  ],
                ),
              ),
              IconButton(
                onPressed: () => _selectShort((_index - 1 + youtubeShorts.length) % youtubeShorts.length),
                style: IconButton.styleFrom(backgroundColor: HeritageColors.deepTeak),
                icon: const Icon(Icons.keyboard_arrow_up, color: HeritageColors.brightGold),
              ),
              const SizedBox(width: 6),
              IconButton(
                onPressed: () => _selectShort((_index + 1) % youtubeShorts.length),
                style: IconButton.styleFrom(backgroundColor: HeritageColors.deepTeak),
                icon: const Icon(Icons.keyboard_arrow_down, color: HeritageColors.brightGold),
              ),
            ],
          ),
        ),
        Expanded(
          child: Padding(
            padding: const EdgeInsets.symmetric(horizontal: 14),
            child: Container(
              decoration: BoxDecoration(
                color: Colors.black,
                borderRadius: BorderRadius.circular(18),
                border: Border.all(color: HeritageColors.gold, width: 2),
              ),
              clipBehavior: Clip.antiAlias,
              child: Column(
                children: [
                  Expanded(child: WebViewWidget(controller: _controller)),
                  Container(
                    width: double.infinity,
                    padding: const EdgeInsets.all(12),
                    color: HeritageColors.deepTeak,
                    child: Text(
                      current.title,
                      maxLines: 2,
                      overflow: TextOverflow.ellipsis,
                      style: const TextStyle(color: Colors.white, fontWeight: FontWeight.w800, fontSize: 13),
                    ),
                  ),
                ],
              ),
            ),
          ),
        ),
        const SizedBox(height: 8),
        SizedBox(
          height: 112,
          child: ListView.separated(
            padding: const EdgeInsets.symmetric(horizontal: 14),
            scrollDirection: Axis.horizontal,
            itemCount: youtubeShorts.length,
            separatorBuilder: (_, __) => const SizedBox(width: 8),
            itemBuilder: (_, idx) {
              final sh = youtubeShorts[idx];
              final selected = idx == _index;
              return GestureDetector(
                onTap: () => _selectShort(idx),
                child: Container(
                  width: 88,
                  decoration: BoxDecoration(
                    color: Colors.white,
                    borderRadius: BorderRadius.circular(12),
                    border: Border.all(
                      color: selected ? HeritageColors.rust : const Color(0xFFE4CCA8),
                      width: selected ? 2.5 : 1,
                    ),
                  ),
                  clipBehavior: Clip.antiAlias,
                  child: Column(
                    children: [
                      Image.network(
                        'https://img.youtube.com/vi/${sh.videoId}/hqdefault.jpg',
                        height: 76,
                        width: 88,
                        fit: BoxFit.cover,
                        errorBuilder: (_, __, ___) => Container(height: 76, color: Colors.black),
                      ),
                      Padding(
                        padding: const EdgeInsets.all(4),
                        child: Text(
                          sh.title,
                          maxLines: 1,
                          overflow: TextOverflow.ellipsis,
                          style: const TextStyle(fontSize: 10, fontWeight: FontWeight.bold),
                        ),
                      ),
                    ],
                  ),
                ),
              );
            },
          ),
        ),
        const SizedBox(height: 8),
      ],
    );
  }
}

/* ============================================================================
 * 5. HOME TAB (WEBSITE HOME PAGE CONTENT)
 * ============================================================================ */
class HomeTabScreen extends StatelessWidget {
  const HomeTabScreen({super.key});

  static const _awards = [
    ('2003', 'assets/images/award-2003-ap-tourism.jpg', 'AP State Tourism Award 2003 — Hon’ble CM Sri N. Chandrababu Naidu'),
    ('2005', 'assets/images/award-2005-ap-tourism.jpg', 'AP State Tourism Award 2005 — Dept. of Tourism Excellence'),
    ('2006', 'assets/images/award-2006-ap-tourism.jpg', 'World Tourism Day Award 2006 — Govt. of Andhra Pradesh'),
    ('2019', 'assets/images/award-2019-ap-tourism.jpg', 'AP State Tourism Excellence Award 2019 — Vijayawada'),
    ('2023', 'assets/images/award-2023-ap-tourism.jpg', 'AP State Annual Tourism Excellence Award 2023'),
    ('2024', 'assets/images/award-2024-ap-tourism.jpg', 'Andhra Pradesh Tourism Excellence Award 2024'),
    ('2025', 'assets/images/award-2025-ap-tourism.jpg', 'World Tourism Day 2025 State Award — CM Sri N. Chandrababu Naidu'),
    ('2026', 'assets/images/award-2026-ap-tourism.jpg', 'AP Tourism Excellence Award 2026 — 8th State Award Milestone'),
  ];

  @override
  Widget build(BuildContext context) {
    return ListView(
      children: [
        // Hero Banner
        Container(
          decoration: const BoxDecoration(
            image: DecorationImage(image: AssetImage('assets/images/bg_hero.jpg'), fit: BoxFit.cover),
          ),
          child: Container(
            padding: const EdgeInsets.all(20),
            decoration: const BoxDecoration(
              gradient: LinearGradient(
                begin: Alignment.topCenter,
                end: Alignment.bottomCenter,
                colors: [Color(0xAAFFF8EE), Color(0xE8F7EEDF)],
              ),
            ),
            child: Column(
              children: [
                Container(
                  width: 120,
                  height: 120,
                  decoration: BoxDecoration(
                    shape: BoxShape.circle,
                    border: Border.all(color: HeritageColors.gold, width: 4),
                    boxShadow: const [BoxShadow(color: Colors.black26, blurRadius: 16)],
                  ),
                  clipBehavior: Clip.antiAlias,
                  child: Image.asset('assets/images/founder.jpg', fit: BoxFit.cover),
                ),
                const SizedBox(height: 10),
                Container(
                  padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 6),
                  decoration: BoxDecoration(
                    color: HeritageColors.creamCard,
                    borderRadius: BorderRadius.circular(30),
                    border: Border.all(color: HeritageColors.gold, width: 1.5),
                  ),
                  child: const Column(
                    children: [
                      Text('Dr. R. Mani Bhushan', style: TextStyle(fontWeight: FontWeight.w900, fontSize: 15, color: HeritageColors.textDark)),
                      Text('FOUNDER & DIRECTOR • 8 TIMES STATE LEVEL AWARDEE', style: TextStyle(fontSize: 10, fontWeight: FontWeight.w800, color: HeritageColors.rust)),
                    ],
                  ),
                ),
                const SizedBox(height: 14),
                const Text(
                  'DIGITAL VIDEOS, TV2RISM, VTTF.',
                  textAlign: TextAlign.center,
                  style: TextStyle(fontSize: 22, fontWeight: FontWeight.w900, fontStyle: FontStyle.italic, color: HeritageColors.darkEspresso),
                ),
                const SizedBox(height: 4),
                const Text(
                  'your single stop to Branding & Promotion',
                  textAlign: TextAlign.center,
                  style: TextStyle(fontSize: 14, fontWeight: FontWeight.w700, fontStyle: FontStyle.italic, color: HeritageColors.rust),
                ),
                const SizedBox(height: 12),
                ElevatedButton.icon(
                  onPressed: () => openVideoPlayerModal(
                    context,
                    videoId: 'Dqzejzxim9I',
                    title: 'TV2RISM Official Video Showcase',
                    description: 'Official TV2RISM AI, Digital Videos & VTTF showcase highlighting 25+ years of tourism filmmaking, AI labs, and branding.',
                    seriesTitle: 'Official Showcase',
                  ),
                  style: ElevatedButton.styleFrom(
                    backgroundColor: HeritageColors.rust,
                    foregroundColor: Colors.white,
                    shape: RoundedRectangleBorder(
                      borderRadius: BorderRadius.circular(30),
                      side: const BorderSide(color: HeritageColors.brightGold),
                    ),
                  ),
                  icon: const Icon(Icons.play_circle_fill, color: HeritageColors.brightGold),
                  label: const Text('Watch Official Showcase Video', style: TextStyle(fontWeight: FontWeight.w800)),
                ),
              ],
            ),
          ),
        ),

        // Portfolio Intro Banner
        Padding(
          padding: const EdgeInsets.all(14),
          child: ClipRRect(
            borderRadius: BorderRadius.circular(16),
            child: Image.asset('assets/images/tv2rism-portfolio-intro.jpg', fit: BoxFit.cover),
          ),
        ),

        // About TV2RISM
        Padding(
          padding: const EdgeInsets.symmetric(horizontal: 14),
          child: Container(
            padding: const EdgeInsets.all(16),
            decoration: BoxDecoration(
              color: Colors.white,
              borderRadius: BorderRadius.circular(18),
              border: Border.all(color: HeritageColors.gold),
            ),
            child: const Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text('About TV2RISM', style: TextStyle(fontSize: 18, fontWeight: FontWeight.w900, color: HeritageColors.textDark)),
                SizedBox(height: 6),
                Text(
                  'Founded by Dr. R. Mani Bhushan Kumar, TV2RISM and Digital Videos AI Labs blend over 25 years of high-impact cinematography, national broadcasting, and tourism documentaries with Agentic AI, custom RAG frameworks, and cloud engineering.',
                  style: TextStyle(fontSize: 13, height: 1.5, color: HeritageColors.textMuted),
                ),
              ],
            ),
          ),
        ),

        // 8-Time State Level Awardee
        Padding(
          padding: const EdgeInsets.all(14),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              const Text(
                '8-Time State Level Awardee (2003 – 2026)',
                style: TextStyle(fontSize: 16, fontWeight: FontWeight.w900, color: HeritageColors.textDark),
              ),
              const SizedBox(height: 10),
              GridView.builder(
                shrinkWrap: true,
                physics: const NeverScrollableScrollPhysics(),
                itemCount: _awards.length,
                gridDelegate: const SliverGridDelegateWithFixedCrossAxisCount(
                  crossAxisCount: 2,
                  mainAxisSpacing: 10,
                  crossAxisSpacing: 10,
                  childAspectRatio: 1.05,
                ),
                itemBuilder: (_, idx) {
                  final aw = _awards[idx];
                  return Container(
                    decoration: BoxDecoration(
                      color: Colors.white,
                      borderRadius: BorderRadius.circular(14),
                      border: Border.all(color: const Color(0xFFE2CBAF)),
                    ),
                    clipBehavior: Clip.antiAlias,
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Container(
                          height: 95,
                          width: double.infinity,
                          color: const Color(0xFF1E0901),
                          child: Image.asset(aw.$2, fit: BoxFit.contain),
                        ),
                        Padding(
                          padding: const EdgeInsets.all(8),
                          child: Column(
                            crossAxisAlignment: CrossAxisAlignment.start,
                            children: [
                              Text(aw.$1, style: const TextStyle(fontWeight: FontWeight.w900, fontSize: 12, color: HeritageColors.rust)),
                              Text(aw.$3, maxLines: 2, overflow: TextOverflow.ellipsis, style: const TextStyle(fontSize: 10, fontWeight: FontWeight.w600)),
                            ],
                          ),
                        ),
                      ],
                    ),
                  );
                },
              ),
            ],
          ),
        ),
      ],
    );
  }
}

/* ============================================================================
 * 6. MERGED CSR ACTIVITIES & SPIRITUAL / PRESS GALLERY TAB
 * ============================================================================ */
class CsrGalleryTabScreen extends StatelessWidget {
  const CsrGalleryTabScreen({super.key});

  static const _galleryPhotos = [
    ('assets/images/krishnam_poster.jpg', '“Krishnam Vande Jagadgurum” — Heritage Poster'),
    ('assets/images/vttf-gallery-67.jpg', 'Krishnashtami — The Divine Sound of Lord Sri Krishna'),
    ('assets/images/vttf-gallery-80.jpg', 'Simhachalam Chandanotsavam AI Song'),
    ('assets/images/vttf-gallery-43.jpg', 'Namo Vasavi Temple Web Launch (Parvathipuram)'),
    ('assets/images/vttf-gallery-55.jpg', 'Tirumala Balaji Sri Darshanam Tour Package'),
    ('assets/images/vttf-gallery-34.jpg', 'Hon’ble CM Sri N. Chandrababu Naidu Meeting'),
    ('assets/images/vttf-gallery-28.jpg', 'Govt. of AP Certificate — Best Film on AP Tourism'),
    ('assets/images/vttf-gallery-29.jpg', '2026 AP State Tourism Trophy — AI Tourism'),
    ('assets/images/vttf-gallery-16.jpg', 'Icon of India National Award Recognition'),
  ];

  @override
  Widget build(BuildContext context) {
    return ListView(
      padding: const EdgeInsets.all(14),
      children: [
        // CSR: Krishnam Vande Jagadgurum
        Container(
          padding: const EdgeInsets.all(14),
          decoration: BoxDecoration(
            color: Colors.white,
            borderRadius: BorderRadius.circular(18),
            border: Border.all(color: HeritageColors.gold, width: 2),
          ),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Container(
                padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 4),
                decoration: BoxDecoration(
                  color: const Color(0xFFFAEED8),
                  borderRadius: BorderRadius.circular(20),
                  border: Border.all(color: HeritageColors.gold),
                ),
                child: const Text(
                  'VTTF CSR MOVEMENT • పత్రికా ప్రకటన',
                  style: TextStyle(fontSize: 10, fontWeight: FontWeight.w800, color: HeritageColors.rust),
                ),
              ),
              const SizedBox(height: 10),
              ClipRRect(
                borderRadius: BorderRadius.circular(12),
                child: Image.asset('assets/images/krishnam_banner.jpg', fit: BoxFit.cover),
              ),
              const SizedBox(height: 12),
              const Text(
                '“Krishnam Vande Jagadgurum” — Free Krishna Idol for Every Home',
                style: TextStyle(fontSize: 17, fontWeight: FontWeight.w900, color: HeritageColors.rust),
              ),
              const SizedBox(height: 6),
              const Text(
                '“కృష్ణం వందే జగద్గురుమ్” – ప్రతి ఇంటికీ ఉచితంగా శ్రీకృష్ణ ప్రతిమ!',
                style: TextStyle(fontSize: 13, fontWeight: FontWeight.w800, color: HeritageColors.textDark),
              ),
              const SizedBox(height: 8),
              const Text(
                'Launched by VTTF Founder President Dr. R. Mani Bhushan & Vice President Sri Aditya Bhushan to bring Bhagavad Gita values, devotion, peace, and positive energy to every household.',
                style: TextStyle(fontSize: 13, height: 1.5, color: HeritageColors.textMuted),
              ),
              const SizedBox(height: 12),
              SizedBox(
                width: double.infinity,
                child: ElevatedButton.icon(
                  onPressed: () => launchUrl(
                    Uri.parse('https://wa.me/919848418582?text=Jai%20Sri%20Krishna!%20I%20want%20to%20join%20Krishnam%20Vande%20Jagadgurum.'),
                    mode: LaunchMode.externalApplication,
                  ),
                  style: ElevatedButton.styleFrom(
                    backgroundColor: HeritageColors.rust,
                    foregroundColor: Colors.white,
                    shape: RoundedRectangleBorder(
                      borderRadius: BorderRadius.circular(30),
                      side: const BorderSide(color: HeritageColors.brightGold),
                    ),
                  ),
                  icon: const Icon(Icons.chat, color: HeritageColors.brightGold, size: 18),
                  label: const Text('Request Free Idol (9848418582)', style: TextStyle(fontWeight: FontWeight.w800)),
                ),
              ),
            ],
          ),
        ),
        const SizedBox(height: 18),

        // Merged Press & Spiritual Heritage Gallery
        const Text(
          'Press & Spiritual Heritage Gallery',
          style: TextStyle(fontSize: 17, fontWeight: FontWeight.w900, color: HeritageColors.textDark),
        ),
        const SizedBox(height: 10),
        GridView.builder(
          shrinkWrap: true,
          physics: const NeverScrollableScrollPhysics(),
          itemCount: _galleryPhotos.length,
          gridDelegate: const SliverGridDelegateWithFixedCrossAxisCount(
            crossAxisCount: 2,
            mainAxisSpacing: 10,
            crossAxisSpacing: 10,
            childAspectRatio: 0.95,
          ),
          itemBuilder: (_, idx) {
            final item = _galleryPhotos[idx];
            return GestureDetector(
              onTap: () => showDialog(
                context: context,
                builder: (_) => Dialog(
                  backgroundColor: HeritageColors.creamCard,
                  child: Column(
                    mainAxisSize: MainAxisSize.min,
                    children: [
                      Image.asset(item.$1, fit: BoxFit.contain),
                      Padding(
                        padding: const EdgeInsets.all(12),
                        child: Text(item.$2, style: const TextStyle(fontWeight: FontWeight.bold, fontSize: 13)),
                      ),
                    ],
                  ),
                ),
              ),
              child: Container(
                decoration: BoxDecoration(
                  color: Colors.white,
                  borderRadius: BorderRadius.circular(14),
                  border: Border.all(color: const Color(0xFFE2CBAF)),
                ),
                clipBehavior: Clip.antiAlias,
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Container(
                      height: 105,
                      width: double.infinity,
                      color: const Color(0xFF1E0901),
                      child: Image.asset(item.$1, fit: BoxFit.contain),
                    ),
                    Padding(
                      padding: const EdgeInsets.all(8),
                      child: Text(
                        item.$2,
                        maxLines: 2,
                        overflow: TextOverflow.ellipsis,
                        style: const TextStyle(fontSize: 11, fontWeight: FontWeight.w700, color: HeritageColors.textDark),
                      ),
                    ),
                  ],
                ),
              ),
            );
          },
        ),
      ],
    );
  }
}

/* ============================================================================
 * 7. CONTACT TAB
 * ============================================================================ */
class ContactTabScreen extends StatelessWidget {
  const ContactTabScreen({super.key});

  @override
  Widget build(BuildContext context) {
    return ListView(
      padding: const EdgeInsets.symmetric(vertical: 16),
      children: [
        Padding(
          padding: const EdgeInsets.symmetric(horizontal: 16),
          child: Container(
            padding: const EdgeInsets.all(18),
            decoration: BoxDecoration(
              color: Colors.white,
              borderRadius: BorderRadius.circular(20),
              border: Border.all(color: HeritageColors.gold, width: 2),
            ),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                const Text('Get In Touch', style: TextStyle(fontSize: 20, fontWeight: FontWeight.w900, color: HeritageColors.textDark)),
                const SizedBox(height: 6),
                const Text(
                  'TV2RISM AI • Digital Videos AI Labs • Visakha Travel & Tourism Foundation (VTTF)',
                  style: TextStyle(fontSize: 13, color: HeritageColors.textMuted),
                ),
                const SizedBox(height: 16),
                SizedBox(
                  width: double.infinity,
                  child: ElevatedButton.icon(
                    onPressed: () => launchUrl(Uri.parse('tel:9848418582')),
                    style: ElevatedButton.styleFrom(
                      backgroundColor: HeritageColors.rust,
                      foregroundColor: Colors.white,
                      padding: const EdgeInsets.symmetric(vertical: 14),
                      shape: RoundedRectangleBorder(
                        borderRadius: BorderRadius.circular(30),
                        side: const BorderSide(color: HeritageColors.brightGold),
                      ),
                    ),
                    icon: const Icon(Icons.call, color: HeritageColors.brightGold),
                    label: const Text('Call +91 98484 18582', style: TextStyle(fontWeight: FontWeight.w800)),
                  ),
                ),
              ],
            ),
          ),
        ),
        const SizedBox(height: 14),
        // Full-width landscape banner under the phone number
        Container(
          width: double.infinity,
          decoration: const BoxDecoration(
            border: Border.symmetric(
              horizontal: BorderSide(color: HeritageColors.gold, width: 2),
            ),
          ),
          child: AspectRatio(
            aspectRatio: 16 / 9,
            child: Image.asset(
              'assets/images/intro_banner.jpg',
              width: double.infinity,
              fit: BoxFit.cover,
            ),
          ),
        ),
        const SizedBox(height: 14),
        Padding(
          padding: const EdgeInsets.symmetric(horizontal: 16),
          child: Container(
            padding: const EdgeInsets.all(18),
            decoration: BoxDecoration(
              color: Colors.white,
              borderRadius: BorderRadius.circular(20),
              border: Border.all(color: HeritageColors.gold, width: 2),
            ),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                SizedBox(
                  width: double.infinity,
                  child: OutlinedButton.icon(
                    onPressed: () => launchUrl(Uri.parse('https://wa.me/919848418582'), mode: LaunchMode.externalApplication),
                    style: OutlinedButton.styleFrom(
                      padding: const EdgeInsets.symmetric(vertical: 14),
                      side: const BorderSide(color: HeritageColors.gold, width: 1.5),
                      shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(30)),
                    ),
                    icon: const Icon(Icons.chat, color: Colors.green),
                    label: const Text('WhatsApp TV2RISM AI', style: TextStyle(fontWeight: FontWeight.w800, color: HeritageColors.textDark)),
                  ),
                ),
                const Divider(height: 28),
                const Text('Email: talentcomputers2013@gmail.com', style: TextStyle(fontSize: 13, fontWeight: FontWeight.w600)),
                const SizedBox(height: 4),
                const Text('Location: Visakhapatnam, Andhra Pradesh, India', style: TextStyle(fontSize: 13, fontWeight: FontWeight.w600)),
              ],
            ),
          ),
        ),
      ],
    );
  }
}
