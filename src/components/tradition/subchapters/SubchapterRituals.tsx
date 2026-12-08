import React from 'react';
import { getCloudinaryUrl, getCloudinarySrcSet } from '../../../config/cloudinary';

const prasthanImg = '/images/Chapter/Palkhi%20Departure%20at%20Dehu%20and%20Alandi.png';
const mendyacheImg = '/images/Chapter/Marathi%20Sheep%20Procession%20Festival.png';
const ringanImg = getCloudinaryUrl('Ringan', { width: 900, dpr: false });
const ringanSrcSet = getCloudinarySrcSet('Ringan', [480, 800, 1200]);
const dhavaImg = getCloudinaryUrl('Dhava', { width: 900, dpr: false });
const dhavaSrcSet = getCloudinarySrcSet('Dhava', [480, 800, 1200]);

const SIBLING_SAINTS = [
  { name: 'Sant Nivruttinath', origin: 'Trimbakeshwar', image: '/images/saints/nivruttinath.jpg' },
  { name: 'Sant Dnyaneshwar', origin: 'Alandi', image: '/images/saints/dnyaneshwar.jpg' },
  { name: 'Sant Sopankaka', origin: 'Saswad', image: '/images/saints/sopankaka.webp' },
  { name: 'Sant Muktabai', origin: 'Muktainagar', image: '/images/saints/muktabai.webp' },
];

export const SubchapterRituals: React.FC = () => {
  return (
    <section id="subchapter-rituals-content" className="tradition-section tradition-origins-section chapter-origins-editorial living-traditions-section">
      {/* Subtle Faded Heritage Margin Watermarks (Opacity ~3.5%) */}
      <div className="editorial-margin-watermark left" aria-hidden="true">
        <span className="watermark-flower">❀</span>
        <div className="watermark-rule"></div>
        <span className="watermark-dot"></span>
        <span className="watermark-dot"></span>
        <span className="watermark-dot"></span>
        <div className="watermark-rule"></div>
        <span className="watermark-flower">❀</span>
      </div>
      <div className="editorial-margin-watermark right" aria-hidden="true">
        <span className="watermark-tilak">॥</span>
        <div className="watermark-rule"></div>
        <span className="watermark-motif">रिंगण</span>
        <div className="watermark-rule"></div>
        <span className="watermark-tilak">॥</span>
      </div>

      <div className="tradition-container">
        {/* ========================================================================= */}
        {/* SECTION 01: PRASTHAN – SACRED DEPARTURES                                  */}
        {/* ========================================================================= */}
        <div className="origins-foundation-spread" id="section-prasthan">
          <div className="foundation-spread-corner tl">❦</div>
          <div className="foundation-spread-corner tr">❦</div>
          <div className="foundation-spread-corner bl">❦</div>
          <div className="foundation-spread-corner br">❦</div>

          <div className="editorial-section-flow">
            <div className="editorial-intro-block">
              <span className="origins-section-label">Section 01 • Ceremonial Departures</span>
              <h3 className="keepers-section-title">
                Prasthan – Sacred Departures
              </h3>

              <p className="origins-lead-text">
                Before hundreds of kilometers of open highway unfold, the Wari begins in deeply charged moments of collective prayer known as <strong>Prasthan</strong>—the ceremonial departure of the saints' sacred Padukas from Dehu and Alandi.
              </p>
            </div>

            <div className="editorial-featured-media-wrap">
              <div className="foundation-image-blend-wrapper">
                <img
                  src={prasthanImg}
                  alt="Palkhi Prasthan departure Aarti and ceremonial procession at Dehu and Alandi temples"
                  className="foundation-blend-img"
                  loading="lazy"
                  decoding="async"
                />
                <div className="blend-gold-border"></div>
              </div>
              <div className="foundation-media-caption">
                <span className="caption-tag">Documentary Archive • Section 01</span>
                <p className="caption-desc">
                  Ceremonial Palkhi <em>Prasthan</em> departure Aarti and gathering of Warkaris at the Dehu and Alandi shrines.
                </p>
              </div>
            </div>

            <div className="editorial-blocks-grid-2">
              <div className="editorial-card">
                <div className="editorial-card-header">
                  <span className="editorial-card-ornament">❖</span>
                  <h4 className="editorial-card-title">
                    Aarti at Angadshah Baba Samadhi <span className="editorial-card-marathi">(देहू प्रस्थान)</span>
                  </h4>
                </div>
                <p className="editorial-card-desc">
                  As Jagadguru Sant Tukaram Maharaj’s Palkhi steps out of Dehu (via Inamdar Wada) on its annual pilgrimage, its very first honorary ceremonial halt and Abhang Aarti (<em>Manachi Aarti</em>) takes place at the shrine/Dargah of <strong>Hazrat Angadshah Baba</strong> on the outskirts of Dehu. Preserved for over three centuries, this tradition commemorates the deep spiritual bond shared between Sant Tukaram Maharaj and the Sufi saint, uniting devotees across faiths in living Hindu–Muslim harmony.
                </p>
              </div>

              <div className="editorial-card">
                <div className="editorial-card-header">
                  <span className="editorial-card-ornament">❖</span>
                  <h4 className="editorial-card-title">
                    The Alandi Temple Kalash <span className="editorial-card-marathi">(कलश हलणे)</span>
                  </h4>
                </div>
                <p className="editorial-card-desc">
                  At Sant Dnyaneshwar Maharaj’s Samadhi Temple in Alandi, tens of thousands keep vigil in the courtyard and along the Indrayani banks as Mauli’s Padukas are lifted for departure. According to cherished Warkari devotional tradition, devotees gaze upward at the temple’s golden spire (<em>Kalash</em>) and perceive it gently trembling as the palanquin moves—revered across generations as a spiritual sign of Mauli’s active blessing amidst resounding chants of <em>“Mauli, Mauli!”</em>
                </p>
              </div>
            </div>

            <div className="editorial-closing-badge-wrap text-center" style={{ marginTop: '1.2rem', borderTop: 'none', paddingTop: 0 }}>
              <div className="foundation-era-inline-badge centered">
                <span className="era-badge-dot">●</span>
                <span className="era-badge-text">Dehu &amp; Alandi Sacred Departures</span>
              </div>
            </div>
          </div>
        </div>

        <div className="origins-decorative-separator" aria-hidden="true">
          <span className="separator-line"></span>
          <span className="separator-motif">❖</span>
          <span className="separator-line"></span>
        </div>

        {/* ========================================================================= */}
        {/* SECTION 02: EN-ROUTE SACRED ENCOUNTERS                                    */}
        {/* ========================================================================= */}
        <div className="origins-foundation-spread" id="section-en-route">
          <div className="foundation-spread-corner tl">❦</div>
          <div className="foundation-spread-corner tr">❦</div>
          <div className="foundation-spread-corner bl">❦</div>
          <div className="foundation-spread-corner br">❦</div>

          <div className="editorial-section-flow">
            <div className="editorial-intro-block">
              <span className="origins-section-label">Section 02 • Along the Pilgrimage Highway</span>
              <h3 className="keepers-section-title">
                En-Route Sacred Encounters
              </h3>

              <p className="origins-lead-text">
                Beyond daily marching stages, specific crossroads along the pilgrimage routes preserve centuries-old encounters of sibling reverence and inclusive community welcome that express the egalitarian soul of Bhagavata Dharma.
              </p>
            </div>

            <div className="editorial-blocks-grid-2">
              <div className="editorial-card">
                <div className="editorial-card-header">
                  <span className="editorial-card-ornament">❖</span>
                  <h4 className="editorial-card-title">
                    Bandhubhet <span className="editorial-card-marathi">(बंधुभेट)</span>
                  </h4>
                </div>
                <p className="editorial-card-desc">
                  Sant Nivruttinath, Sant Dnyaneshwar, Sant Sopankaka, and Sant Muktabai stand as the four founding sibling saints of the Warkari path, each Palkhi setting forth from their respective sacred shrines toward Pandharpur. Near <strong>Tappa (Velapur)</strong> in Solapur district, Sant Dnyaneshwar Maharaj’s Palkhi and his younger brother Sant Sopankaka Maharaj’s Palkhi (departing from Saswad) converge face-to-face in an emotional roadside reunion known as <strong>Bandhubhet</strong>. Mankaris from both chariots exchange coconuts and prasad amid jubilant cries of <em>“Mauli–Sopandev”</em> before all four sibling lineages unite at Pandharpur.
                </p>
              </div>

              <div className="editorial-card">
                <div className="editorial-card-header">
                  <span className="editorial-card-ornament">❖</span>
                  <h4 className="editorial-card-title">
                    The Devotional Welcome at Yavat <span className="editorial-card-marathi">(यवत स्वागत)</span>
                  </h4>
                </div>
                <p className="editorial-card-desc">
                  When Jagadguru Sant Tukaram Maharaj’s Palkhi halts at <strong>Yavat</strong> in Pune district, the region’s folk-art heritage transforms into an offering of Bhakti. For over three decades, women performers from traditional Lavani and Tamasha ensembles in the Yavat–Kedgaon belt set aside stage shows during Wari to erect devotional welcome stages along the onward route. Singing Sant Tukaram’s <em>Abhangs</em> and Sant Eknath’s <em>Bharuds</em> alongside serving warm meals, they embody the Warkari conviction that devotion embraces every community without barrier.
                </p>
              </div>
            </div>

            {/* Sibling Saint Portrait Reference Strip (labeled strictly as portraits of the four siblings) */}
            <div className="sibling-portraits-strip" aria-label="The Four Warkari Sibling Saints">
              <span className="sibling-strip-label">The Four Sibling Saint Lineages (Portrait Reference)</span>
              <div className="sibling-portraits-row">
                {SIBLING_SAINTS.map((saint) => (
                  <div key={saint.name} className="sibling-portrait-chip">
                    <div className="sibling-avatar-ring">
                      <img
                        src={saint.image}
                        alt={`${saint.name} portrait`}
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                    <div className="sibling-meta">
                      <span className="sibling-name">{saint.name}</span>
                      <span className="sibling-origin">{saint.origin}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="editorial-closing-badge-wrap text-center" style={{ marginTop: '1.2rem', borderTop: 'none', paddingTop: 0 }}>
              <div className="foundation-era-inline-badge centered">
                <span className="era-badge-dot">●</span>
                <span className="era-badge-text">Brotherly Reunion &amp; Inclusive Highway Welcome</span>
              </div>
            </div>
          </div>
        </div>

        <div className="origins-decorative-separator" aria-hidden="true">
          <span className="separator-line"></span>
          <span className="separator-motif">❖</span>
          <span className="separator-line"></span>
        </div>

        {/* ========================================================================= */}
        {/* SECTION 03: RINGAN – A SACRED MOMENT OF DEVOTION                          */}
        {/* ========================================================================= */}
        <div className="origins-foundation-spread" id="section-ringan">
          <div className="foundation-spread-corner tl">❦</div>
          <div className="foundation-spread-corner tr">❦</div>
          <div className="foundation-spread-corner bl">❦</div>
          <div className="foundation-spread-corner br">❦</div>

          <div className="ringan-section-flow">
            {/* Part A: Full-Width Introduction */}
            <div className="ringan-intro-block">
              <span className="origins-section-label">Section 03 • The Gallop of Grace</span>
              <h3 className="keepers-section-title">
                Ringan – A Sacred Moment of Devotion
              </h3>

              <p className="origins-lead-text">
                Ringan is celebrated as one of the most distinctive and spiritually electrifying traditions of the Pandharpur Wari. In open countryside fields along the pilgrimage route, hundreds of thousands of Warkaris gather in disciplined, reverent formations, transforming dusty rural arenas into vast open-air sanctuaries of collective devotion.
              </p>
            </div>

            {/* Part B: Featured Prominent Visual & Documentary Caption Plaque */}
            <div className="ringan-featured-media-wrap">
              <div className="foundation-image-blend-wrapper">
                <img
                  src={ringanImg}
                  srcSet={ringanSrcSet}
                  sizes="(max-width: 768px) 92vw, 800px"
                  alt="Sacred horse galloping in the Ringan ritual surrounded by concentric formations of Warkaris"
                  className="foundation-blend-img"
                  loading="lazy"
                  decoding="async"
                />
                <div className="blend-gold-border"></div>
              </div>
              <div className="foundation-media-caption">
                <span className="caption-tag">Documentary Archive • Horse Ringan</span>
                <p className="caption-desc">
                  The riderless sacred horse (<em>Maulicha Ashwa</em>) surges through concentric circles of devotees during Gole Ringan.
                </p>
              </div>
            </div>

            {/* Part C: Side-by-Side Dual Horse Ringan Blocks (Stacked on Mobile) */}
            <p className="tradition-paragraph" style={{ marginBottom: '1.2rem' }}>
              The equestrian ritual is enacted in two time-honored forms across the pilgrimage highway:
            </p>

            <div className="ringan-rituals-dual-grid">
              <div className="ritual-card">
                <div className="ritual-card-header">
                  <span className="ritual-ornament">❖</span>
                  <h4 className="ritual-title">
                    Gole Ringan <span className="marathi-term">(गोल रिंगण)</span>
                  </h4>
                </div>
                <p className="ritual-desc">
                  Devotees arrange themselves into vast concentric circular rings. The sacred horse (<em>Maulicha Ashwa</em> or <em>Tukaram Maharajncha Ashwa</em>), riderless and adorned in ceremonial silver reins and saddle, gallops around the enclosed circle with breathless speed. As the sacred steed surges past, Warkaris eagerly scoop up the consecrated dust kicked up by its hooves (<em>Dhulibhet</em>), touching it reverently to their foreheads as a direct blessing from the saint.
                </p>
              </div>

              <div className="ritual-card">
                <div className="ritual-card-header">
                  <span className="ritual-ornament">❖</span>
                  <h4 className="ritual-title">
                    Ubhe Ringan <span className="marathi-term">(उभे रिंगण)</span>
                  </h4>
                </div>
                <p className="ritual-desc">
                  Pilgrims form two disciplined parallel lines extending for hundreds of meters along the road, holding high their saffron flags to create an open corridor through which the holy horse gallops in majesty, greeted by the thunderous roar of cymbals and tears of joy.
                </p>
              </div>
            </div>

            {/* Separate Distinct Subsection for Mendyache Ringan (never merged with horse Ringan) */}
            <div className="mendyache-subsection" id="section-mendyache-ringan">
              <div className="editorial-featured-media-wrap" style={{ marginTop: '1.8rem' }}>
                <div className="foundation-image-blend-wrapper">
                  <img
                    src={mendyacheImg}
                    alt="Mendyache Ringan at Katewadi with herds of sheep circling Sant Tukaram Maharaj Palkhi chariot"
                    className="foundation-blend-img"
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="blend-gold-border"></div>
                </div>
                <div className="foundation-media-caption">
                  <span className="caption-tag">Documentary Archive • Mendyache Ringan</span>
                  <p className="caption-desc">
                    Pastoral herds circling Sant Tukaram Maharaj’s Palkhi chariot during <em>Mendyache Ringan</em> at Katewadi.
                  </p>
                </div>
              </div>

              <div className="ritual-card" style={{ maxWidth: '980px', margin: '0 auto' }}>
                <div className="ritual-card-header">
                  <span className="ritual-ornament">❖</span>
                  <h4 className="ritual-title">
                    Mendyache Ringan <span className="marathi-term">(मेंढ्यांचे रिंगण)</span>
                  </h4>
                </div>
                <p className="ritual-desc">
                  Quite distinct from the sacred horse formations above, <strong>Mendyache Ringan</strong> is a unique pastoral ritual observed at <strong>Katewadi</strong> (Baramati taluka) during Jagadguru Sant Tukaram Maharaj’s Palkhi procession. Local shepherd (<em>Dhangar</em>) families bring adorned herds of sheep (<em>mendhya</em>) to circumambulate Sant Tukaram’s Palkhi chariot amidst joyous chanting of <em>“Gyanba–Tukaram”</em>. Rooted in deep agrarian gratitude, communities traditionally perform this sacred circle to seek protection from disease, invoke blessings upon their livestock, and offer rural pastoral life directly into the sanctuary of the Wari.
                </p>
              </div>
            </div>

            {/* Part D: Concluding Full-Width Spiritual Significance */}
            <div className="editorial-concluding-block">
              <p className="tradition-paragraph">
                The sacred horse is venerated as the living spiritual vehicle carrying the unseen presence of Sant Dnyaneshwar or Sant Tukaram. The anticipation, rhythmic breathing, and sudden ecstatic gallop symbolize the swiftness of divine grace—reminding the seeker that devotion transcends intellectual effort when the heart surrenders in pure faith.
              </p>

              <div className="editorial-closing-badge-wrap text-center" style={{ marginTop: '1.2rem', borderTop: 'none', paddingTop: 0 }}>
                <div className="foundation-era-inline-badge centered">
                  <span className="era-badge-dot">●</span>
                  <span className="era-badge-text">Sacred Formations • Horse &amp; Pastoral Ringan</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Decorative Separator 2 */}
        <div className="origins-decorative-separator" aria-hidden="true">
          <span className="separator-line"></span>
          <span className="separator-motif">❖</span>
          <span className="separator-line"></span>
        </div>

        {/* ========================================================================= */}
        {/* SECTION 04: DHAVA – THE JOY OF SEEING PANDHARPUR                          */}
        {/* ========================================================================= */}
        <div className="origins-foundation-spread" id="section-dhava">
          <div className="foundation-spread-corner tl">❦</div>
          <div className="foundation-spread-corner tr">❦</div>
          <div className="foundation-spread-corner bl">❦</div>
          <div className="foundation-spread-corner br">❦</div>

          <div className="dhava-section-flow">
            {/* Part A: Section Label, Part B: Main Heading & Part C: Introduction */}
            <div className="dhava-intro-block">
              <span className="origins-section-label">Section 04 • The Pious Sprint</span>
              <h3 className="keepers-section-title">
                Dhava – The Joy of Seeing Pandharpur
              </h3>

              <p className="origins-lead-text">
                <strong>Dhava</strong> (धावा) is an expression of spontaneous, overflowing devotion and ecstasy that takes place as the Wari draws close to its sacred destination. The word itself translates to "sprinting" or "running" in heartfelt longing toward the beloved.
              </p>
            </div>

            {/* Part D: Main Photograph & Part E: Documentary Caption */}
            <div className="dhava-featured-media-wrap">
              <div className="foundation-image-blend-wrapper">
                <img
                  src={dhavaImg}
                  srcSet={dhavaSrcSet}
                  sizes="(max-width: 768px) 92vw, 800px"
                  alt="Warkaris joyfully sprinting during the Dhava tradition with saffron flags towards Pandharpur"
                  className="foundation-blend-img"
                  loading="lazy"
                  decoding="async"
                />
                <div className="blend-gold-border"></div>
              </div>
              <div className="foundation-media-caption">
                <span className="caption-tag">Documentary Archive • Section 04</span>
                <p className="caption-desc">
                  Pilgrims break into an ecstatic sprint (<em>Dhava</em>) at Baji Raoachi Vihir upon catching their first sight of the Pandharpur temple spire.
                </p>
              </div>
            </div>

            {/* Part F: Remaining Explanatory Paragraphs (Full Content Width) */}
            <div className="dhava-narrative-block">
              <p className="tradition-paragraph">
                The tradition holds special historical significance at <strong>Baji Raoachi Vihir</strong> near Wakhari, approximately eighteen kilometers from Pandharpur. At this location on the highway, the gentle rise in the topography allows pilgrims to catch their very first distant sight of the golden pinnacle (<em>Kalash</em>) of Lord Vitthal’s temple.
              </p>

              <p className="tradition-paragraph">
                Tradition recounts that when Sant Tukaram Maharaj first caught sight of the temple spire from this vantage point, he was overcome with sheer bliss and broke into a running sprint, eager to throw himself at the lotus feet of Lord Panduranga. In emulation of this profound saintly moment, thousands of pilgrims cast aside their walking sticks, forget the blisters on their soles, and dash forward together across the fields waving their saffron banners.
              </p>

              <p className="tradition-paragraph">
                The Dhava marks the emotional climax of weeks of barefoot travel: physical exhaustion instantly dissolves into boundlessly energetic joy as devotees realize that the journey’s long-sought goal is finally within embrace.
              </p>
            </div>

            {/* Part G: Closing Highlight Centered at Bottom */}
            <div className="dhava-closing-badge-wrap text-center">
              <div className="foundation-era-inline-badge centered">
                <span className="era-badge-dot">●</span>
                <span className="era-badge-text">First Sight of Temple Spire • Baji Raoachi Vihir</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SubchapterRituals;
