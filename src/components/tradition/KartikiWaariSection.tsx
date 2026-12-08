import React from 'react';

const alandiKartikiImg = '/images/Chapter/Alandi%20Waari%20at%20Dnyaneshwar%20Temple.png';
const namdevPortraitImg = '/images/saints/namdev.webp';

const KARTIKI_ROUTE_STAGES = [
  { label: 'Prasthan (Pandharpur)', desc: 'Following Kartiki Ekadashi and Gopalkala around Kartiki Pournima, the Palkhi bearing the sacred Padukas of Sant Namdev Maharaj and Lord Pandurang departs Pandharpur on foot.' },
  { label: 'Solapur & Satara Belt', desc: 'Advances over ~7–8 walking days through traditional halts at Bhandishegaon, Velapur, Malshiras, Natepute, and Phaltan with continuous bhajans and Haripath.' },
  { label: 'Nira Snan & Ghat Ascent', desc: 'At the Nira River (Nira Datta Ghat), devotees gather for the sacred ceremonial Nira Snan bathing convergence before marching onward via Jejuri, Saswad, and Pune.' },
  { label: 'Alandi Convergence', desc: 'Reaches Alandi for Kartik Vadya Ekadashi (Nagar Pradakshina) and Kartik Vadya Trayodashi (Mauli’s Sanjeevan Samadhi day), where Sant Namdev’s descendants participate in traditional honors.' },
];

export const KartikiWaariSection: React.FC = () => {
  return (
    <section id="kartiki-wari-content" className="tradition-section tradition-origins-section chapter-origins-editorial living-traditions-section">
      {/* Subtle Faded Heritage Margin Watermarks */}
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
        <span className="watermark-motif">आळंदी</span>
        <div className="watermark-rule"></div>
        <span className="watermark-tilak">॥</span>
      </div>

      <div className="tradition-container">
        {/* ========================================================================= */}
        {/* SECTION 01: THE SIGNIFICANCE OF KARTIKI WAARI                             */}
        {/* ========================================================================= */}
        <div className="origins-foundation-spread" id="section-kartiki-significance">
          <div className="foundation-spread-corner tl">❦</div>
          <div className="foundation-spread-corner tr">❦</div>
          <div className="foundation-spread-corner bl">❦</div>
          <div className="foundation-spread-corner br">❦</div>

          <div className="editorial-section-flow">
            <div className="editorial-intro-block">
              <span className="origins-section-label">Section 01 • The Sacred Month of Kartik</span>
              <h3 className="keepers-section-title">
                The Significance of Kartiki Waari
              </h3>

              <p className="origins-lead-text">
                While the monsoon <strong>Ashadhi Waari</strong> draws millions from every corner of Maharashtra toward Pandharpur, the post-monsoon <strong>Kartiki Waari</strong> illuminates the sacred month of <strong>Kartik</strong> (October–November) with a profound devotional gathering centered upon <strong>Alandi</strong> along the Indrayani River.
              </p>
            </div>

            <div className="editorial-featured-media-wrap">
              <div className="foundation-image-blend-wrapper">
                <img
                  src={alandiKartikiImg}
                  alt="Sacred Palkhi and Warkari devotees gathered outside Shri Sant Dnyaneshwar Maharaj Sanjeevan Samadhi Mandir in Alandi"
                  className="foundation-blend-img"
                  loading="lazy"
                  decoding="async"
                />
                <div className="blend-gold-border"></div>
              </div>
              <div className="foundation-media-caption">
                <span className="caption-tag">Documentary Archive • Kartiki Waari</span>
                <p className="caption-desc">
                  Pilgrims and saffron banners gathered at Shri Sant Dnyaneshwar Maharaj Sanjeevan Samadhi Mandir, Alandi.
                </p>
              </div>
            </div>

            <div className="editorial-narrative-block">
              <p className="tradition-paragraph">
                While Pandharpur also hosts a major Kartiki Shuddha Ekadashi (<em>Prabodhini Ekadashi</em>) Wari, for Warkaris the heart of the Kartik dark fortnight is the <strong>Sanjeevan Samadhi Sohala</strong> of Sant Dnyaneshwar Maharaj (<em>Mauli</em>) in Alandi—commemorating the conscious Samadhi he entered in 1296 CE. Beginning around Kartik Vadya Ashtami with traditional honors at Guru Haibatbaba’s steps (<em>Payri Pujan</em>), the celebration reaches its devotional peaks on <strong>Kartiki Ekadashi</strong> (<em>Nagar Pradakshina</em>) and <strong>Kartik Vadya Trayodashi</strong> (the Samadhi anniversary marked by <em>Pavamana Abhishek</em> and flower-petal showers).
              </p>
            </div>

            <div className="editorial-blocks-grid-2">
              <div className="editorial-card">
                <div className="editorial-card-header">
                  <span className="editorial-card-ornament">❖</span>
                  <h4 className="editorial-card-title">
                    Ashadhi Waari <span className="editorial-card-marathi">(आषाढी वारी)</span>
                  </h4>
                </div>
                <p className="editorial-card-desc">
                  Undertaken during the monsoon month of Ashadh (June–July). Major Palkhis depart Alandi, Dehu, and saint shrines across Maharashtra, converging <strong>towards Pandharpur</strong> for Devshayani Ekadashi to seek Lord Vitthal’s darshan.
                </p>
              </div>

              <div className="editorial-card">
                <div className="editorial-card-header">
                  <span className="editorial-card-ornament">❖</span>
                  <h4 className="editorial-card-title">
                    Kartiki Waari <span className="editorial-card-marathi">(कार्तिकी वारी)</span>
                  </h4>
                </div>
                <p className="editorial-card-desc">
                  Observed after the monsoon in Kartik (October–November). In an inspiring directional complement, Warkaris and Palkhis gather <strong>at Alandi</strong> around Kartik Vadya Ekadashi–Trayodashi to honor Sant Dnyaneshwar Maharaj’s Sanjeevan Samadhi.
                </p>
              </div>
            </div>

            <div className="editorial-closing-badge-wrap text-center" style={{ marginTop: '1.2rem', borderTop: 'none', paddingTop: 0 }}>
              <div className="foundation-era-inline-badge centered">
                <span className="era-badge-dot">●</span>
                <span className="era-badge-text">Alandi Sanjeevan Samadhi • Kartik Vadya Ekadashi–Trayodashi</span>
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
        {/* SECTION 02: PANDURANG PARMATMA & SANT NAMDEV MAHARAJ'S WAARI TO ALANDI    */}
        {/* ========================================================================= */}
        <div className="origins-foundation-spread" id="section-pandurang-namdev-alandi">
          <div className="foundation-spread-corner tl">❦</div>
          <div className="foundation-spread-corner tr">❦</div>
          <div className="foundation-spread-corner bl">❦</div>
          <div className="foundation-spread-corner br">❦</div>

          <div className="editorial-section-flow">
            <div className="editorial-intro-block">
              <span className="origins-section-label">Section 02 • The Reciprocal Pilgrimage</span>
              <h3 className="keepers-section-title">
                Pandurang Parmatma &amp; Sant Namdev Maharaj’s Waari to Alandi
              </h3>

              <p className="origins-lead-text">
                According to cherished Warkari oral tradition, the bond between Lord Vitthal and Sant Dnyaneshwar is one of mutual longing: <em>in Ashadh, Mauli walks to Pandharpur to behold Pandurang; in Kartik, Lord Pandurang Himself accompanies Sant Namdev Maharaj from Pandharpur to Alandi to honor Mauli’s Sanjeevan Samadhi.</em>
              </p>
            </div>

            <div className="foundation-content-grid" style={{ margin: '1.6rem 0' }}>
              <div className="foundation-text-pane">
                <p className="tradition-paragraph">
                  <strong>Sant Namdev Maharaj</strong> (1270–1350 CE)—Sant Dnyaneshwar’s beloved contemporary, Kirtan pioneer, and foremost witness to his Sanjeevan Samadhi—is central to this living legacy. Tradition recounts that after Pandharpur’s Kartiki Ekadashi and Kartiki Pournima Gopalkala observances, the ceremonial Palkhi carrying the sacred Padukas of Sant Namdev Maharaj and Lord Pandurang sets out on foot toward Alandi.
                </p>
                <p className="tradition-paragraph">
                  In Warkari spirituality, this reverse journey affirms that God does not merely wait in Pandharpur to be visited—devotion unites deity and devotee as fellow travelers along the sacred road. Today, descendants of Sant Namdev’s lineage continue to arrive in Alandi with sacred honors for the Trayodashi Samadhi rites.
                </p>
              </div>

              <div className="foundation-media-pane">
                <div className="foundation-image-blend-wrapper">
                  <img
                    src={namdevPortraitImg}
                    alt="Sant Namdev Maharaj playing the Veena in devotional kirtan"
                    className="foundation-blend-img"
                    style={{ objectPosition: 'center top' }}
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="blend-gold-border"></div>
                </div>
              </div>
            </div>

            <div className="editorial-blocks-grid-2">
              {KARTIKI_ROUTE_STAGES.map((stage, idx) => (
                <div key={stage.label} className="editorial-card">
                  <div className="editorial-card-header">
                    <span className="editorial-card-ornament">0{idx + 1}</span>
                    <h4 className="editorial-card-title">{stage.label}</h4>
                  </div>
                  <p className="editorial-card-desc">{stage.desc}</p>
                </div>
              ))}
            </div>

            <div className="editorial-closing-badge-wrap text-center" style={{ marginTop: '1.2rem', borderTop: 'none', paddingTop: 0 }}>
              <div className="foundation-era-inline-badge centered">
                <span className="era-badge-dot">●</span>
                <span className="era-badge-text">Pandharpur ➔ Nira Snan ➔ Alandi</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default KartikiWaariSection;
