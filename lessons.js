// Όλα τα μαθήματα. Κάθε αντικείμενο έχει: title, subtitle, content (HTML),
// και optional `onMount` για να ενεργοποιήσει interactive widgets αφού γίνει render.

const LESSONS = [
// =============================================================
// 1. Εισαγωγή
// =============================================================
{
  title: "Τι είναι το Machine Learning;",
  subtitle: "Ξεκινάμε από το μηδέν — με μια απλή ιδέα.",
  content: `
    <p>Το <strong>Machine Learning (ML)</strong> είναι όταν ένας υπολογιστής <em>μαθαίνει</em> από δεδομένα, αντί να του γράψεις εσύ κάθε κανόνα στον κώδικα.</p>

    <div class="example-box">
      <h4>📧 Παράδειγμα: Ανίχνευση spam</h4>
      <p><span class="tag tag-orange">Παραδοσιακός κώδικας:</span> Γράφεις χιλιάδες κανόνες → "αν περιέχει 'ΚΕΡΔΙΖΕΙΣ' → spam", "αν έχει >3 θαυμαστικά → spam"... Ποτέ δεν τελειώνει.</p>
      <p><span class="tag tag-blue">Με ML:</span> Δίνεις 10.000 emails (κάποια spam, κάποια όχι). Το μοντέλο μαθαίνει <strong>μόνο του</strong> τα μοτίβα.</p>
    </div>

    <div class="diagram">
      <svg viewBox="0 0 600 180" width="600">
        <defs>
          <marker id="arr1" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
            <path d="M0,0 L0,6 L9,3 z" fill="#6ea8fe"/>
          </marker>
        </defs>
        <rect x="20" y="60" width="120" height="60" rx="10" fill="#1e2630" stroke="#6ea8fe" stroke-width="2"/>
        <text x="80" y="85" fill="#e6edf3" text-anchor="middle" font-size="14" font-weight="600">Δεδομένα</text>
        <text x="80" y="105" fill="#8b98a9" text-anchor="middle" font-size="12">(input X)</text>

        <line x1="145" y1="90" x2="225" y2="90" stroke="#6ea8fe" stroke-width="2" marker-end="url(#arr1)"/>

        <rect x="240" y="50" width="140" height="80" rx="10" fill="#1e2630" stroke="#bd93f9" stroke-width="2"/>
        <text x="310" y="85" fill="#bd93f9" text-anchor="middle" font-size="14" font-weight="600">Μοντέλο</text>
        <text x="310" y="105" fill="#8b98a9" text-anchor="middle" font-size="12">(μαθαίνει)</text>

        <line x1="385" y1="90" x2="465" y2="90" stroke="#6ea8fe" stroke-width="2" marker-end="url(#arr1)"/>

        <rect x="480" y="60" width="120" height="60" rx="10" fill="#1e2630" stroke="#50fa7b" stroke-width="2"/>
        <text x="540" y="85" fill="#e6edf3" text-anchor="middle" font-size="14" font-weight="600">Πρόβλεψη</text>
        <text x="540" y="105" fill="#8b98a9" text-anchor="middle" font-size="12">(output y)</text>
      </svg>
      <div class="diagram-caption">Η βασική ροή: δεδομένα → μοντέλο → πρόβλεψη</div>
    </div>

    <h2>Οι 3 βασικοί τύποι ML</h2>
    <div class="cards">
      <div class="card">
        <span class="icon">🎯</span>
        <h4>Supervised</h4>
        <p>Έχεις δεδομένα <strong>+ σωστή απάντηση</strong>. Π.χ. φωτογραφίες σκύλων με ετικέτα "σκύλος".</p>
      </div>
      <div class="card">
        <span class="icon">🔍</span>
        <h4>Unsupervised</h4>
        <p>Έχεις μόνο δεδομένα. Το μοντέλο βρίσκει <strong>μοτίβα μόνο του</strong> (π.χ. ομαδοποίηση πελατών).</p>
      </div>
      <div class="card">
        <span class="icon">🎮</span>
        <h4>Reinforcement</h4>
        <p>Trial &amp; error με <strong>ανταμοιβές</strong>. Έτσι μαθαίνουν AI να παίζουν Chess ή Atari.</p>
      </div>
    </div>

    <div class="callout tip">
      <div class="callout-title">💡 Σε αυτό το tutorial</div>
      Θα εστιάσουμε στο <strong>Supervised Learning</strong> — είναι το πιο κοινό και αυτό που πιθανώς θα χρησιμοποιήσεις στο δικό σου project.
    </div>

    <div class="quiz" data-quiz='{"q":"Έχεις 1000 φωτογραφίες πελατών χωρίς ετικέτες και θες να τους χωρίσεις σε ομάδες ίδιου τύπου. Τι ML χρησιμοποιείς;","options":["Supervised","Unsupervised","Reinforcement"],"answer":1,"explain":"Δεν έχεις ετικέτες → το μοντέλο πρέπει να βρει μόνο του ομάδες (clustering)."}'></div>
  `
},

// =============================================================
// 2. Δεδομένα
// =============================================================
{
  title: "Δεδομένα: Features & Labels",
  subtitle: "Η πρώτη ύλη του ML. Χωρίς καλά δεδομένα, κανένα μοντέλο δεν δουλεύει.",
  content: `
    <p>Κάθε supervised πρόβλημα ML έχει δύο πράγματα:</p>
    <ul>
      <li><strong>Features (X)</strong> — τα χαρακτηριστικά εισόδου</li>
      <li><strong>Label (y)</strong> — αυτό που θες να προβλέψεις</li>
    </ul>

    <div class="example-box">
      <h4>🏠 Παράδειγμα: Πρόβλεψη τιμής σπιτιού</h4>
      <table>
        <thead>
          <tr>
            <th colspan="3" style="text-align:center;color:var(--primary)">Features (X)</th>
            <th style="text-align:center;color:var(--green)">Label (y)</th>
          </tr>
          <tr><th>Τετραγωνικά</th><th>Δωμάτια</th><th>Έτος</th><th>Τιμή €</th></tr>
        </thead>
        <tbody>
          <tr><td>80</td><td>2</td><td>1990</td><td>150.000</td></tr>
          <tr><td>120</td><td>3</td><td>2010</td><td>280.000</td></tr>
          <tr><td>65</td><td>1</td><td>1985</td><td>110.000</td></tr>
          <tr><td>200</td><td>4</td><td>2020</td><td>520.000</td></tr>
        </tbody>
      </table>
    </div>

    <h2>Train / Test Split</h2>
    <p>Δεν χρησιμοποιούμε <em>όλα</em> τα δεδομένα για εκπαίδευση. Κρατάμε ένα κομμάτι για να ελέγξουμε <strong>πόσο καλά μαθαίνει</strong> το μοντέλο.</p>

    <div class="diagram">
      <svg viewBox="0 0 500 100" width="500">
        <rect x="20" y="30" width="350" height="40" fill="#6ea8fe" rx="6"/>
        <text x="195" y="55" fill="#000" text-anchor="middle" font-weight="700" font-size="14">Training Set (80%)</text>

        <rect x="375" y="30" width="105" height="40" fill="#ffb86c" rx="6"/>
        <text x="427" y="55" fill="#000" text-anchor="middle" font-weight="700" font-size="14">Test (20%)</text>
      </svg>
      <div class="diagram-caption">Συνήθης διαχωρισμός: 80% για εκπαίδευση, 20% για έλεγχο</div>
    </div>

    <h3>Γιατί;</h3>
    <p>Φαντάσου να σπουδάζεις για εξετάσεις: αν δεις τα ίδια ερωτήματα στις εξετάσεις που είδες στη μελέτη, δεν ξέρεις αν πραγματικά τα έμαθες ή απλά τα <em>θυμάσαι</em>. Το test set είναι "κρυφές" ερωτήσεις.</p>

    <h2>Καθάρισμα δεδομένων</h2>
    <ul>
      <li>🚫 Διπλότυπες γραμμές → αφαίρεσέ τες</li>
      <li>❓ Κενές τιμές → συμπλήρωσε ή σβήσε</li>
      <li>📏 Διαφορετικές κλίμακες (π.χ. ηλικία 20-80 vs μισθός 1000-50000) → <strong>normalize</strong></li>
      <li>🔤 Κατηγορικά (π.χ. "κόκκινο", "μπλε") → μετατροπή σε αριθμούς (one-hot encoding)</li>
    </ul>

    <div class="callout warn">
      <div class="callout-title">⚠️ Βασικός κανόνας</div>
      <strong>Garbage in → Garbage out.</strong> Το 80% της δουλειάς ενός ML engineer είναι το καθάρισμα δεδομένων. Όχι το μοντέλο.
    </div>

    <div class="quiz" data-quiz='{"q":"Τι κάνεις με ένα feature που έχει τιμές 0-1 και ένα άλλο 0-100000;","options":["Τίποτα, όλα καλά","Normalize ώστε να είναι σε ίδια κλίμακα","Πετάς το ένα από τα δύο"],"answer":1,"explain":"Διαφορετικές κλίμακες κάνουν το training ασταθές. Πάντα κάνε normalize ή standardize."}'></div>
  `
},

// =============================================================
// 3. Linear Regression
// =============================================================
{
  title: "Linear Regression",
  subtitle: "Το πιο απλό supervised μοντέλο: μια ευθεία γραμμή.",
  content: `
    <p>Όταν θέλουμε να προβλέψουμε έναν <strong>αριθμό</strong> (όχι κατηγορία), χρησιμοποιούμε <em>regression</em>. Το πιο απλό είναι το <strong>linear regression</strong>: φτιάχνουμε μια ευθεία που "ταιριάζει" στα δεδομένα.</p>

    <h2>Η μαθηματική φόρμουλα</h2>
    <pre><code>y = w · x + b</code></pre>
    <ul>
      <li><code>x</code> — η είσοδος (π.χ. τετραγωνικά)</li>
      <li><code>y</code> — η έξοδος (π.χ. τιμή)</li>
      <li><code>w</code> — <strong>weight</strong> (κλίση γραμμής)</li>
      <li><code>b</code> — <strong>bias</strong> (πού τέμνει τον άξονα y)</li>
    </ul>
    <p>Το ML βρίσκει τα καλύτερα <code>w</code> και <code>b</code> ώστε η γραμμή να περνάει όσο πιο κοντά γίνεται στα σημεία.</p>

    <div class="diagram">
      <svg viewBox="0 0 400 250" width="400">
        <line x1="40" y1="220" x2="380" y2="220" stroke="#8b98a9" stroke-width="1"/>
        <line x1="40" y1="220" x2="40" y2="20" stroke="#8b98a9" stroke-width="1"/>
        <text x="380" y="240" fill="#8b98a9" font-size="12" text-anchor="end">x (τετραγωνικά)</text>
        <text x="20" y="20" fill="#8b98a9" font-size="12">y (τιμή)</text>

        <line x1="40" y1="200" x2="370" y2="50" stroke="#6ea8fe" stroke-width="2.5"/>

        <circle cx="80" cy="195" r="5" fill="#ffb86c"/>
        <circle cx="130" cy="170" r="5" fill="#ffb86c"/>
        <circle cx="170" cy="155" r="5" fill="#ffb86c"/>
        <circle cx="220" cy="115" r="5" fill="#ffb86c"/>
        <circle cx="270" cy="100" r="5" fill="#ffb86c"/>
        <circle cx="320" cy="70" r="5" fill="#ffb86c"/>

        <text x="280" y="130" fill="#6ea8fe" font-size="13" font-weight="600">y = w·x + b</text>
      </svg>
      <div class="diagram-caption">Η μπλε γραμμή είναι το μοντέλο. Τα πορτοκαλί είναι τα δεδομένα.</div>
    </div>

    <h2>Πώς ξέρει αν η γραμμή είναι "καλή";</h2>
    <p>Με τη <strong>loss function</strong> — μετράει πόσο μακριά είναι κάθε σημείο από τη γραμμή. Στο linear regression χρησιμοποιούμε το <em>Mean Squared Error (MSE)</em>:</p>
    <pre><code>MSE = μέσος όρος((y_πραγματικό - y_πρόβλεψη)²)</code></pre>
    <p>Όσο πιο μικρό το MSE, τόσο καλύτερο το μοντέλο.</p>

    <div class="widget" id="lr-widget">
      <div class="widget-title">🎮 Δοκίμασε: Πρόβλεψη τιμής σπιτιού</div>
      <p style="font-size:13px;color:var(--text-dim);margin-bottom:12px">
        Έχουμε εκπαιδεύσει ένα μοντέλο: <code>τιμή = 2500 · τετραγωνικά + 15000</code>
      </p>
      <div class="input-row">
        <label>Τετραγωνικά:</label>
        <input type="range" id="lr-sqm" min="40" max="250" value="100" step="5"/>
        <span class="value" id="lr-sqm-val">100</span> m²
      </div>
      <div class="result-box">
        <div>Πρόβλεψη τιμής:</div>
        <div class="result-big" id="lr-result">265.000 €</div>
      </div>
    </div>

    <h2>Πέρα από μία μεταβλητή</h2>
    <p>Στην πραγματικότητα έχεις πολλά features. Η φόρμουλα γίνεται:</p>
    <pre><code>y = w₁·x₁ + w₂·x₂ + w₃·x₃ + ... + b</code></pre>
    <p>Π.χ. <code>τιμή = w₁·τετραγωνικά + w₂·δωμάτια + w₃·έτος + b</code></p>

    <div class="quiz" data-quiz='{"q":"Πότε δεν είναι κατάλληλο το linear regression;","options":["Όταν τα δεδομένα έχουν γραμμική σχέση","Όταν η σχέση είναι καμπύλη/μη γραμμική","Όταν έχεις πολλά features"],"answer":1,"explain":"Αν η σχέση δεν είναι γραμμή, μια ευθεία θα κάνει κακές προβλέψεις. Τότε χρειάζεσαι πιο σύνθετα μοντέλα (π.χ. neural networks)."}'></div>
  `,
  onMount: () => {
    const slider = document.getElementById('lr-sqm');
    const val = document.getElementById('lr-sqm-val');
    const res = document.getElementById('lr-result');
    if (!slider) return;
    const update = () => {
      const sqm = +slider.value;
      val.textContent = sqm;
      const price = 2500 * sqm + 15000;
      res.textContent = price.toLocaleString('el-GR') + ' €';
    };
    slider.addEventListener('input', update);
    update();
  }
},

// =============================================================
// 4. Classification
// =============================================================
{
  title: "Classification",
  subtitle: "Πρόβλεψη κατηγορίας αντί για αριθμό.",
  content: `
    <p>Στο classification το μοντέλο απαντάει σε ερωτήσεις τύπου <em>"σε ποια κατηγορία ανήκει;"</em>:</p>
    <ul>
      <li>📧 Email → spam ή όχι; (binary)</li>
      <li>🐶 Φωτογραφία → γάτα, σκύλος, πουλί; (multi-class)</li>
      <li>💳 Συναλλαγή → απάτη ή νόμιμη;</li>
      <li>🎬 Κριτική ταινίας → θετική ή αρνητική;</li>
    </ul>

    <h2>Η ιδέα: Decision Boundary</h2>
    <p>Φαντάσου τα δεδομένα σου σαν σημεία σε χάρτη. Το μοντέλο τραβάει μια <strong>γραμμή/καμπύλη</strong> που χωρίζει τις κατηγορίες.</p>

    <div class="diagram">
      <svg viewBox="0 0 400 280" width="400">
        <line x1="40" y1="240" x2="380" y2="240" stroke="#8b98a9" stroke-width="1"/>
        <line x1="40" y1="240" x2="40" y2="20" stroke="#8b98a9" stroke-width="1"/>

        <line x1="60" y1="60" x2="370" y2="220" stroke="#bd93f9" stroke-width="2.5" stroke-dasharray="6,4"/>

        <circle cx="100" cy="200" r="6" fill="#ff5555"/>
        <circle cx="130" cy="180" r="6" fill="#ff5555"/>
        <circle cx="170" cy="210" r="6" fill="#ff5555"/>
        <circle cx="200" cy="230" r="6" fill="#ff5555"/>
        <circle cx="230" cy="200" r="6" fill="#ff5555"/>

        <circle cx="180" cy="80" r="6" fill="#50fa7b"/>
        <circle cx="220" cy="100" r="6" fill="#50fa7b"/>
        <circle cx="260" cy="60" r="6" fill="#50fa7b"/>
        <circle cx="290" cy="120" r="6" fill="#50fa7b"/>
        <circle cx="320" cy="90" r="6" fill="#50fa7b"/>

        <text x="100" y="50" fill="#50fa7b" font-size="13" font-weight="600">● Κατηγορία A</text>
        <text x="240" y="260" fill="#ff5555" font-size="13" font-weight="600">● Κατηγορία B</text>
        <text x="240" y="170" fill="#bd93f9" font-size="12">Decision Boundary</text>
      </svg>
      <div class="diagram-caption">Το μοντέλο μαθαίνει πού να τραβήξει τη γραμμή που χωρίζει τις κατηγορίες.</div>
    </div>

    <h2>Logistic Regression — η απλή λύση</h2>
    <p>Παρά το όνομα, είναι μοντέλο <em>classification</em>. Δίνει πιθανότητα 0-1.</p>
    <pre><code>πιθανότητα = sigmoid(w·x + b)</code></pre>
    <p>Αν η πιθανότητα &gt; 0.5 → κατηγορία 1, αλλιώς κατηγορία 0.</p>

    <div class="diagram">
      <svg viewBox="0 0 400 200" width="400">
        <line x1="40" y1="180" x2="380" y2="180" stroke="#8b98a9" stroke-width="1"/>
        <line x1="200" y1="180" x2="200" y2="20" stroke="#8b98a9" stroke-width="1" stroke-dasharray="3,3"/>
        <line x1="40" y1="100" x2="380" y2="100" stroke="#8b98a9" stroke-width="1" stroke-dasharray="3,3"/>

        <path d="M 40,170 Q 150,170 200,100 Q 250,30 380,30" fill="none" stroke="#6ea8fe" stroke-width="3"/>

        <text x="385" y="35" fill="#50fa7b" font-size="12">1</text>
        <text x="385" y="175" fill="#ff5555" font-size="12">0</text>
        <text x="380" y="195" fill="#8b98a9" font-size="12" text-anchor="end">x</text>
        <text x="55" y="100" fill="#8b98a9" font-size="11">0.5 → όριο απόφασης</text>
      </svg>
      <div class="diagram-caption">Sigmoid: μεταφράζει οποιαδήποτε τιμή σε πιθανότητα 0-1.</div>
    </div>

    <h2>Πέρα από 2 κατηγορίες (Multi-class)</h2>
    <p>Για 3+ κατηγορίες χρησιμοποιούμε <strong>softmax</strong>: δίνει πιθανότητα για κάθε κατηγορία και αθροίζουν σε 1.</p>
    <div class="example-box">
      <h4>Παράδειγμα: ταξινόμηση εικόνας</h4>
      <pre><code>Πρόβλεψη: { γάτα: 0.85, σκύλος: 0.10, πουλί: 0.05 }
→ "γάτα" (η μεγαλύτερη πιθανότητα)</code></pre>
    </div>

    <h2>Πώς μετράμε επιτυχία;</h2>
    <table>
      <thead><tr><th>Metric</th><th>Τι μετράει</th></tr></thead>
      <tbody>
        <tr><td><strong>Accuracy</strong></td><td>% σωστών προβλέψεων</td></tr>
        <tr><td><strong>Precision</strong></td><td>Από αυτά που είπε "spam", πόσα όντως ήταν;</td></tr>
        <tr><td><strong>Recall</strong></td><td>Από όλα τα πραγματικά spam, πόσα έπιασε;</td></tr>
        <tr><td><strong>F1</strong></td><td>Ισορροπία precision & recall</td></tr>
      </tbody>
    </table>

    <div class="callout warn">
      <div class="callout-title">⚠️ Παγίδα του accuracy</div>
      Αν 99% των emails δεν είναι spam, ένα μοντέλο που λέει πάντα "όχι spam" έχει 99% accuracy αλλά είναι άχρηστο! Σε <em>imbalanced</em> datasets χρησιμοποίησε precision/recall.
    </div>

    <div class="quiz" data-quiz='{"q":"Έχεις dataset με 95% υγιείς ασθενείς και 5% με ασθένεια. Ποια metric είναι πιο σημαντική;","options":["Accuracy","Recall (να μην χάνεις πραγματικούς ασθενείς)","Καμία, είναι ίδιες"],"answer":1,"explain":"Σε ιατρικά προβλήματα δεν θες να ΧΑΣΕΙΣ ασθενείς — το recall μετράει πόσους πραγματικούς ασθενείς πιάνεις."}'></div>
  `
},

// =============================================================
// 5. Neural Networks
// =============================================================
{
  title: "Neural Networks",
  subtitle: "Το μυαλό πίσω από το deep learning.",
  content: `
    <p>Όταν τα δεδομένα είναι πολύπλοκα (εικόνες, κείμενο, ήχος) — οι ευθείες γραμμές δεν φτάνουν. Χρειαζόμαστε <strong>νευρωνικά δίκτυα</strong>.</p>

    <h2>Ο νευρώνας</h2>
    <p>Κάθε <em>νευρώνας</em> κάνει 3 πράγματα:</p>
    <ol>
      <li>Παίρνει εισόδους (x₁, x₂, ...)</li>
      <li>Τις πολλαπλασιάζει με weights και αθροίζει: <code>z = w₁x₁ + w₂x₂ + ... + b</code></li>
      <li>Περνάει το αποτέλεσμα μέσα από μια <strong>activation function</strong> (π.χ. ReLU)</li>
    </ol>

    <div class="diagram">
      <svg viewBox="0 0 500 200" width="500">
        <circle cx="60" cy="60" r="20" fill="#1e2630" stroke="#6ea8fe" stroke-width="2"/>
        <text x="60" y="65" fill="#e6edf3" text-anchor="middle" font-size="14">x₁</text>
        <circle cx="60" cy="120" r="20" fill="#1e2630" stroke="#6ea8fe" stroke-width="2"/>
        <text x="60" y="125" fill="#e6edf3" text-anchor="middle" font-size="14">x₂</text>
        <circle cx="60" cy="180" r="20" fill="#1e2630" stroke="#6ea8fe" stroke-width="2"/>
        <text x="60" y="185" fill="#e6edf3" text-anchor="middle" font-size="14">x₃</text>

        <line x1="80" y1="60" x2="240" y2="115" stroke="#8b98a9" stroke-width="1.5"/>
        <line x1="80" y1="120" x2="240" y2="120" stroke="#8b98a9" stroke-width="1.5"/>
        <line x1="80" y1="180" x2="240" y2="125" stroke="#8b98a9" stroke-width="1.5"/>

        <text x="140" y="80" fill="#ffb86c" font-size="11">w₁</text>
        <text x="140" y="115" fill="#ffb86c" font-size="11">w₂</text>
        <text x="140" y="160" fill="#ffb86c" font-size="11">w₃</text>

        <circle cx="270" cy="120" r="35" fill="#1e2630" stroke="#bd93f9" stroke-width="2.5"/>
        <text x="270" y="115" fill="#e6edf3" text-anchor="middle" font-size="12">Σ + b</text>
        <text x="270" y="135" fill="#bd93f9" text-anchor="middle" font-size="12">activation</text>

        <line x1="305" y1="120" x2="400" y2="120" stroke="#50fa7b" stroke-width="2"/>
        <text x="430" y="125" fill="#50fa7b" text-anchor="middle" font-size="14" font-weight="600">y</text>
      </svg>
      <div class="diagram-caption">Ένας μόνος νευρώνας: εισόδους → άθροιση με weights → activation → έξοδος</div>
    </div>

    <h2>Activation Functions</h2>
    <p>Χωρίς activation, ένα νευρωνικό δίκτυο = linear regression (τίποτα νέο). Η μη-γραμμικότητα είναι αυτή που του δίνει δύναμη.</p>
    <div class="cards">
      <div class="card">
        <h4>ReLU</h4>
        <p><code>max(0, x)</code><br/>Η πιο κοινή. Γρήγορη και αποτελεσματική για hidden layers.</p>
      </div>
      <div class="card">
        <h4>Sigmoid</h4>
        <p>Παράγει τιμή 0-1. Καλή για binary classification στο τελευταίο layer.</p>
      </div>
      <div class="card">
        <h4>Softmax</h4>
        <p>Για multi-class. Δίνει πιθανότητες που αθροίζουν σε 1.</p>
      </div>
    </div>

    <h2>Πολλά Layers = Deep Learning</h2>
    <p>Ένα δίκτυο με πολλά layers μπορεί να μάθει σύνθετες σχέσεις. Κάθε layer μαθαίνει διαφορετικό επίπεδο αφαίρεσης.</p>

    <div class="diagram">
      <svg viewBox="0 0 540 280" width="540" id="nn-svg"></svg>
      <div class="diagram-caption">Ένα δίκτυο με input layer, 2 hidden layers, και output layer.</div>
    </div>

    <div class="example-box">
      <h4>📷 Παράδειγμα: Αναγνώριση εικόνας</h4>
      <ul style="margin-top:6px">
        <li>Layer 1 → ανιχνεύει ακμές (edges)</li>
        <li>Layer 2 → συνδυάζει ακμές σε σχήματα</li>
        <li>Layer 3 → σχήματα γίνονται μέρη (μάτι, μύτη)</li>
        <li>Layer 4 → μέρη γίνονται αντικείμενο (πρόσωπο γάτας)</li>
      </ul>
    </div>

    <div class="callout tip">
      <div class="callout-title">💡 Πρακτικός κανόνας</div>
      Για ταμπουλικά δεδομένα (πίνακες) → 2-3 hidden layers με 32-128 νευρώνες αρκούν. Δεν χρειάζεσαι τεράστια δίκτυα.
    </div>

    <div class="quiz" data-quiz='{"q":"Αν αφαιρέσεις τις activation functions από ένα δίκτυο 100 layers, σε τι είναι ισοδύναμο;","options":["Σε ένα 50-layer δίκτυο","Σε ένα linear regression","Σε ένα random forest"],"answer":1,"explain":"Χωρίς μη-γραμμικότητα, οι linear πράξεις σε σειρά καταρρέουν σε μία linear πράξη. Όση βαθύτητα κι αν έχεις, το αποτέλεσμα είναι linear regression."}'></div>
  `,
  onMount: () => {
    const svg = document.getElementById('nn-svg');
    if (!svg) return;
    const layers = [3, 5, 5, 2];
    const w = 540, h = 280;
    const layerX = layers.map((_, i) => 60 + i * (w - 120) / (layers.length - 1));
    const colors = ['#6ea8fe', '#bd93f9', '#bd93f9', '#50fa7b'];

    // connections
    for (let l = 0; l < layers.length - 1; l++) {
      for (let i = 0; i < layers[l]; i++) {
        const y1 = (h / (layers[l] + 1)) * (i + 1);
        for (let j = 0; j < layers[l + 1]; j++) {
          const y2 = (h / (layers[l + 1] + 1)) * (j + 1);
          const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
          line.setAttribute('x1', layerX[l]);
          line.setAttribute('y1', y1);
          line.setAttribute('x2', layerX[l + 1]);
          line.setAttribute('y2', y2);
          line.setAttribute('stroke', '#2a3441');
          line.setAttribute('stroke-width', '1');
          svg.appendChild(line);
        }
      }
    }
    // nodes
    layers.forEach((n, l) => {
      for (let i = 0; i < n; i++) {
        const y = (h / (n + 1)) * (i + 1);
        const c = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
        c.setAttribute('cx', layerX[l]);
        c.setAttribute('cy', y);
        c.setAttribute('r', 14);
        c.setAttribute('fill', '#1e2630');
        c.setAttribute('stroke', colors[l]);
        c.setAttribute('stroke-width', '2');
        svg.appendChild(c);
      }
    });
    // labels
    const labels = ['Input', 'Hidden 1', 'Hidden 2', 'Output'];
    layerX.forEach((x, i) => {
      const t = document.createElementNS('http://www.w3.org/2000/svg', 'text');
      t.setAttribute('x', x);
      t.setAttribute('y', h - 5);
      t.setAttribute('fill', colors[i]);
      t.setAttribute('text-anchor', 'middle');
      t.setAttribute('font-size', '12');
      t.setAttribute('font-weight', '600');
      t.textContent = labels[i];
      svg.appendChild(t);
    });
  }
},

// =============================================================
// 6. Training
// =============================================================
{
  title: "Πώς εκπαιδεύεται ένα μοντέλο",
  subtitle: "Loss, Gradient Descent, Epochs — όλα τα μυστικά μαζί.",
  content: `
    <p>Ένα νευρωνικό μαθαίνει με 4 επαναλαμβανόμενα βήματα:</p>

    <div class="diagram">
      <svg viewBox="0 0 600 220" width="600">
        <defs>
          <marker id="arr2" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
            <path d="M0,0 L0,6 L9,3 z" fill="#6ea8fe"/>
          </marker>
        </defs>
        <rect x="20" y="80" width="110" height="60" rx="8" fill="#1e2630" stroke="#6ea8fe" stroke-width="2"/>
        <text x="75" y="105" fill="#e6edf3" text-anchor="middle" font-size="13" font-weight="600">1. Forward</text>
        <text x="75" y="125" fill="#8b98a9" text-anchor="middle" font-size="11">Πρόβλεψη</text>

        <line x1="135" y1="110" x2="170" y2="110" stroke="#6ea8fe" stroke-width="2" marker-end="url(#arr2)"/>

        <rect x="175" y="80" width="110" height="60" rx="8" fill="#1e2630" stroke="#ffb86c" stroke-width="2"/>
        <text x="230" y="105" fill="#e6edf3" text-anchor="middle" font-size="13" font-weight="600">2. Loss</text>
        <text x="230" y="125" fill="#8b98a9" text-anchor="middle" font-size="11">Πόσο έσφαλε</text>

        <line x1="290" y1="110" x2="325" y2="110" stroke="#6ea8fe" stroke-width="2" marker-end="url(#arr2)"/>

        <rect x="330" y="80" width="110" height="60" rx="8" fill="#1e2630" stroke="#bd93f9" stroke-width="2"/>
        <text x="385" y="105" fill="#e6edf3" text-anchor="middle" font-size="13" font-weight="600">3. Backward</text>
        <text x="385" y="125" fill="#8b98a9" text-anchor="middle" font-size="11">Gradients</text>

        <line x1="445" y1="110" x2="480" y2="110" stroke="#6ea8fe" stroke-width="2" marker-end="url(#arr2)"/>

        <rect x="485" y="80" width="110" height="60" rx="8" fill="#1e2630" stroke="#50fa7b" stroke-width="2"/>
        <text x="540" y="105" fill="#e6edf3" text-anchor="middle" font-size="13" font-weight="600">4. Update</text>
        <text x="540" y="125" fill="#8b98a9" text-anchor="middle" font-size="11">Weights</text>

        <path d="M 540,150 Q 540,190 75,190 Q 75,160 75,150" fill="none" stroke="#6ea8fe" stroke-width="2" stroke-dasharray="4,3" marker-end="url(#arr2)"/>
        <text x="307" y="210" fill="#8b98a9" text-anchor="middle" font-size="12" font-style="italic">επανάληψη × 1000s</text>
      </svg>
    </div>

    <h2>Gradient Descent — η μαγεία</h2>
    <p>Φαντάσου το loss σαν ένα βουνό. Είσαι στην κορυφή και θες να κατέβεις στην κοιλάδα (μικρότερο loss). Το <strong>gradient</strong> σου λέει σε ποια κατεύθυνση είναι ο γκρεμός. Κάνεις ένα μικρό βήμα προς εκεί, και επαναλαμβάνεις.</p>

    <div class="diagram">
      <svg viewBox="0 0 400 220" width="400">
        <line x1="40" y1="200" x2="380" y2="200" stroke="#8b98a9" stroke-width="1"/>
        <line x1="40" y1="200" x2="40" y2="20" stroke="#8b98a9" stroke-width="1"/>
        <text x="380" y="215" fill="#8b98a9" font-size="11" text-anchor="end">weight</text>
        <text x="50" y="20" fill="#8b98a9" font-size="11">loss</text>

        <path d="M 50,40 Q 130,200 210,180 Q 290,160 370,90" fill="none" stroke="#6ea8fe" stroke-width="2.5"/>

        <circle cx="80" cy="70" r="6" fill="#ff5555"/>
        <circle cx="120" cy="140" r="6" fill="#ffb86c"/>
        <circle cx="160" cy="170" r="6" fill="#ffb86c"/>
        <circle cx="210" cy="180" r="6" fill="#50fa7b"/>

        <text x="80" y="55" fill="#ff5555" font-size="11" text-anchor="middle">start</text>
        <text x="210" y="195" fill="#50fa7b" font-size="11" text-anchor="middle">minimum</text>
      </svg>
      <div class="diagram-caption">Κάθε βήμα μειώνει το loss, μέχρι να φτάσουμε σε ελάχιστο.</div>
    </div>

    <h2>Βασικές έννοιες</h2>
    <table>
      <thead><tr><th>Όρος</th><th>Σημασία</th></tr></thead>
      <tbody>
        <tr><td><strong>Epoch</strong></td><td>Μία πλήρης διέλευση όλων των δεδομένων εκπαίδευσης</td></tr>
        <tr><td><strong>Batch</strong></td><td>Μικρή ομάδα δεδομένων που το μοντέλο βλέπει μαζί</td></tr>
        <tr><td><strong>Learning Rate</strong></td><td>Πόσο μεγάλο βήμα κάνουμε σε κάθε update (συνήθως 0.001 - 0.01)</td></tr>
        <tr><td><strong>Optimizer</strong></td><td>Ο αλγόριθμος που κάνει τα updates (π.χ. SGD, Adam — το Adam είναι ο default)</td></tr>
      </tbody>
    </table>

    <div class="callout warn">
      <div class="callout-title">⚠️ Learning Rate</div>
      Πολύ μεγάλο → "πηδάει" πάνω από το ελάχιστο και αποκλίνει.<br/>
      Πολύ μικρό → εκπαιδεύεται αιώνια.<br/>
      Ξεκίνα με <code>0.001</code> και προσάρμοσε.
    </div>

    <div class="widget">
      <div class="widget-title">📊 Παρακολούθηση εκπαίδευσης (live demo)</div>
      <p style="font-size:13px;color:var(--text-dim);margin-bottom:10px">Πάτα Start για να δεις πώς πέφτει το loss σε epochs:</p>
      <button class="btn btn-primary" id="loss-demo-btn">▶ Start Training</button>
      <canvas id="loss-canvas" class="chart" width="700" height="240" style="margin-top:14px;width:100%;height:240px"></canvas>
    </div>

    <div class="quiz" data-quiz='{"q":"Παρατηρείς ότι το loss σου ανεβοκατεβαίνει χαοτικά. Τι κάνεις;","options":["Αυξάνεις το learning rate","Μειώνεις το learning rate","Αυξάνεις τα epochs"],"answer":1,"explain":"Χαοτικό loss = το βήμα είναι πολύ μεγάλο. Μείωσε το learning rate (π.χ. από 0.01 σε 0.001)."}'></div>
  `,
  onMount: () => {
    const btn = document.getElementById('loss-demo-btn');
    const canvas = document.getElementById('loss-canvas');
    if (!btn || !canvas) return;
    const ctx = canvas.getContext('2d');
    let running = false;

    function drawCurve(losses, total) {
      const w = canvas.width, h = canvas.height;
      ctx.fillStyle = '#1a2128';
      ctx.fillRect(0, 0, w, h);
      // grid
      ctx.strokeStyle = '#2a3441'; ctx.lineWidth = 1;
      for (let i = 1; i < 5; i++) {
        const y = (h / 5) * i;
        ctx.beginPath(); ctx.moveTo(40, y); ctx.lineTo(w - 10, y); ctx.stroke();
      }
      // axes
      ctx.strokeStyle = '#8b98a9'; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(40, 10); ctx.lineTo(40, h - 30); ctx.lineTo(w - 10, h - 30); ctx.stroke();
      ctx.fillStyle = '#8b98a9'; ctx.font = '12px sans-serif';
      ctx.fillText('loss', 8, 20);
      ctx.fillText('epoch', w - 50, h - 8);

      if (losses.length < 2) return;
      const maxLoss = losses[0];
      const px = (i) => 40 + (i / (total - 1)) * (w - 60);
      const py = (l) => 10 + (1 - l / maxLoss) * (h - 50);

      ctx.strokeStyle = '#6ea8fe'; ctx.lineWidth = 2.5;
      ctx.beginPath();
      losses.forEach((l, i) => i === 0 ? ctx.moveTo(px(i), py(l)) : ctx.lineTo(px(i), py(l)));
      ctx.stroke();

      // current value
      const last = losses[losses.length - 1];
      ctx.fillStyle = '#50fa7b';
      ctx.font = 'bold 14px sans-serif';
      ctx.fillText('loss = ' + last.toFixed(3), w - 130, 30);
    }

    btn.addEventListener('click', async () => {
      if (running) return;
      running = true;
      btn.disabled = true;
      btn.textContent = '⏳ Training...';
      const total = 50;
      const losses = [];
      let loss = 1.0;
      for (let i = 0; i < total; i++) {
        // exponential decay + noise
        loss = loss * 0.93 + (Math.random() - 0.5) * 0.04;
        loss = Math.max(0.02, loss);
        losses.push(loss);
        drawCurve(losses, total);
        await new Promise(r => setTimeout(r, 60));
      }
      btn.disabled = false;
      btn.textContent = '🔁 Επανάληψη';
      running = false;
    });
    drawCurve([], 50);
  }
},

// =============================================================
// 7. Overfitting & Validation
// =============================================================
{
  title: "Overfitting & Πρακτικές Εκπαίδευσης",
  subtitle: "Πώς να μην ξεγελιέσαι από εντυπωσιακά νούμερα.",
  content: `
    <p>Έχεις 99% accuracy στα training data. Έχεις ένα φοβερό μοντέλο; <strong>Όχι απαραίτητα.</strong></p>

    <h2>Underfitting vs Good Fit vs Overfitting</h2>
    <div class="diagram">
      <svg viewBox="0 0 660 220" width="660">
        ${[0,1,2].map(i => `
          <g transform="translate(${i*220},0)">
            <rect x="20" y="20" width="180" height="170" fill="#1a2128" stroke="#2a3441" rx="6"/>
            ${[[40,150],[60,135],[85,140],[110,120],[135,110],[160,90],[180,70]].map(([x,y]) => `<circle cx="${x}" cy="${y}" r="4" fill="#ffb86c"/>`).join('')}
            ${i === 0 ? '<line x1="35" y1="125" x2="185" y2="100" stroke="#ff5555" stroke-width="2.5"/>' : ''}
            ${i === 1 ? '<path d="M 35 150 Q 110 80 185 70" stroke="#50fa7b" stroke-width="2.5" fill="none"/>' : ''}
            ${i === 2 ? '<path d="M 35 150 Q 50 130 60 135 Q 70 140 85 140 Q 100 145 110 120 Q 120 95 135 110 Q 150 125 160 90 Q 175 60 180 70" stroke="#bd93f9" stroke-width="2.5" fill="none"/>' : ''}
            <text x="110" y="210" fill="${['#ff5555','#50fa7b','#bd93f9'][i]}" text-anchor="middle" font-size="13" font-weight="600">${['Underfitting','Καλό fit','Overfitting'][i]}</text>
          </g>
        `).join('')}
      </svg>
      <div class="diagram-caption">Το μοντέλο πρέπει να μάθει το <em>μοτίβο</em>, όχι τον θόρυβο.</div>
    </div>

    <h2>Πώς το αναγνωρίζεις;</h2>
    <table>
      <thead><tr><th></th><th>Train Loss</th><th>Test Loss</th><th>Πρόβλημα</th></tr></thead>
      <tbody>
        <tr><td><strong>Underfitting</strong></td><td>Υψηλό</td><td>Υψηλό</td><td>Πολύ απλό μοντέλο</td></tr>
        <tr><td><strong>Καλό fit</strong></td><td>Χαμηλό</td><td>Χαμηλό</td><td>—</td></tr>
        <tr><td><strong>Overfitting</strong></td><td>Πολύ χαμηλό</td><td>Υψηλό</td><td>Απομνημόνευσε αντί να μάθει</td></tr>
      </tbody>
    </table>

    <h2>Λύσεις για Overfitting</h2>
    <div class="cards">
      <div class="card">
        <h4>📊 Περισσότερα δεδομένα</h4>
        <p>Η νο.1 λύση. Όσο πιο πολλά, τόσο πιο δύσκολο να απομνημονεύσει.</p>
      </div>
      <div class="card">
        <h4>🎲 Dropout</h4>
        <p>Σβήνει τυχαία νευρώνες κατά το training. Αναγκάζει το δίκτυο να μην εξαρτάται από συγκεκριμένα paths.</p>
      </div>
      <div class="card">
        <h4>📏 Regularization</h4>
        <p>L1/L2 penalty στα weights → τα κρατάει μικρά → απλούστερο μοντέλο.</p>
      </div>
      <div class="card">
        <h4>⏹️ Early Stopping</h4>
        <p>Σταμάτα όταν το test loss αρχίσει να ανεβαίνει (ακόμα κι αν το train πέφτει).</p>
      </div>
    </div>

    <h2>Validation Set</h2>
    <p>Στην πραγματικότητα χωρίζουμε σε <strong>3</strong>:</p>
    <ul>
      <li><strong>Train (60-70%)</strong> → εκπαιδεύεις</li>
      <li><strong>Validation (15-20%)</strong> → επιλέγεις hyperparameters (learning rate, layers κτλ)</li>
      <li><strong>Test (15-20%)</strong> → ΜΟΝΟ στο τέλος, για τελικό έλεγχο</li>
    </ul>
    <div class="callout warn">
      <div class="callout-title">🔒 Χρυσός κανόνας</div>
      Μην χρησιμοποιείς το test set για να βελτιώσεις το μοντέλο! Αν το κάνεις, "διαρρέει" πληροφορία και θα αποτύχεις στην παραγωγή.
    </div>

    <h2>Hyperparameter Tuning — Συμβουλές</h2>
    <pre><code>Learning rate:  ξεκίνα με 0.001, δοκίμασε 0.01 / 0.0001
Batch size:     32 ή 64 για τα περισσότερα προβλήματα
Layers:         1-3 hidden για tabular data
Neurons/layer:  32, 64, 128 — δοκίμασε powers of 2
Epochs:         βάλε πολλά + early stopping</code></pre>

    <div class="quiz" data-quiz='{"q":"Train accuracy: 99%. Test accuracy: 65%. Τι κάνεις πρώτα;","options":["Προσθέτεις περισσότερα layers","Προσθέτεις dropout / regularization","Αυξάνεις το learning rate"],"answer":1,"explain":"Κλασικό overfitting (μεγάλο gap). Πρόσθεσε dropout, regularization, ή πάρε περισσότερα δεδομένα. Περισσότερα layers θα το χειροτερέψει."}'></div>
  `
},

// =============================================================
// 8. EDA & Visualization
// =============================================================
{
  title: "EDA & Visualization",
  subtitle: "Πριν φτιάξεις μοντέλο, καταλάβε τα δεδομένα.",
  content: `
    <p><strong>EDA (Exploratory Data Analysis)</strong> = το βήμα που οι αρχάριοι παραλείπουν και μετά εκπλήσσονται που το μοντέλο δεν δουλεύει. Αν δεν ξέρεις τι έχεις στα δεδομένα, δεν μπορείς να βγάλεις τίποτα από αυτά.</p>

    <h2>Πρώτες 5 ερωτήσεις σε νέο dataset</h2>
    <ol>
      <li>Πόσες γραμμές &amp; στήλες έχω;</li>
      <li>Τι τύπου είναι κάθε στήλη; (αριθμός, κείμενο, ημερομηνία)</li>
      <li>Πού έχω missing values;</li>
      <li>Πώς κατανέμεται κάθε στήλη; (μέσος όρος, εύρος, outliers)</li>
      <li>Ποιες στήλες σχετίζονται με αυτό που θέλω να προβλέψω;</li>
    </ol>

    <h2>Βασικά Statistics</h2>
    <table>
      <thead><tr><th>Metric</th><th>Σημασία</th><th>Παράδειγμα μισθών (€)</th></tr></thead>
      <tbody>
        <tr><td><strong>Mean</strong></td><td>Μέσος όρος — επηρεάζεται από outliers</td><td>2.500</td></tr>
        <tr><td><strong>Median</strong></td><td>Η μεσαία τιμή — robust σε outliers</td><td>2.100</td></tr>
        <tr><td><strong>Std</strong></td><td>Πόσο διασκορπισμένα είναι</td><td>800</td></tr>
        <tr><td><strong>Min/Max</strong></td><td>Άκρα — ψάξε για ύποπτα</td><td>500 / 25.000</td></tr>
        <tr><td><strong>25%, 50%, 75%</strong></td><td>Quartiles — το 75% είναι κάτω από αυτό</td><td>1.800 / 2.100 / 2.900</td></tr>
      </tbody>
    </table>

    <div class="callout tip">
      <div class="callout-title">💡 Mean vs Median</div>
      Αν mean &gt;&gt; median → υπάρχουν λίγες πολύ μεγάλες τιμές (right-skewed). Συνηθισμένο σε εισόδημα, τιμές, views.
    </div>

    <h2>Histograms — βλέπεις την κατανομή</h2>
    <p>Χωρίζεις τις τιμές σε κάδους (bins) και μετράς πόσες πέφτουν σε κάθε κάδο.</p>

    <div class="widget">
      <div class="widget-title">📊 Interactive Histogram</div>
      <div class="input-row">
        <label>Distribution:</label>
        <select id="eda-dist">
          <option value="normal">Normal (κανονική)</option>
          <option value="skewed">Right-skewed (μισθοί)</option>
          <option value="bimodal">Bimodal (2 κορυφές)</option>
          <option value="uniform">Uniform</option>
        </select>
      </div>
      <div class="input-row">
        <label>Bins:</label>
        <input type="range" id="eda-bins" min="5" max="50" value="20"/>
        <span class="value" id="eda-bins-val">20</span>
      </div>
      <canvas id="eda-canvas" class="chart" width="700" height="240" style="margin-top:10px;width:100%;height:240px"></canvas>
    </div>

    <h2>Correlations — ποιο feature βοηθάει;</h2>
    <p>Συντελεστής συσχέτισης από -1 έως 1:</p>
    <ul>
      <li><strong>+1</strong> → τέλεια θετική σχέση (όσο αυξάνει το ένα, αυξάνει το άλλο)</li>
      <li><strong>0</strong> → καμία γραμμική σχέση</li>
      <li><strong>-1</strong> → τέλεια αρνητική</li>
    </ul>

    <div class="diagram">
      <svg viewBox="0 0 600 200" width="600">
        ${[['+0.9', 0], ['+0.0', 1], ['-0.9', 2]].map(([label, idx]) => `
          <g transform="translate(${idx*200},0)">
            <rect x="20" y="10" width="160" height="160" fill="#1a2128" stroke="#2a3441" rx="6"/>
            ${Array.from({length: 30}, () => {
              const x = 30 + Math.random() * 140;
              let y;
              if (idx === 0) y = 170 - (x - 30) + (Math.random() - 0.5) * 20;
              else if (idx === 1) y = 30 + Math.random() * 130;
              else y = 30 + (x - 30) + (Math.random() - 0.5) * 20;
              return '<circle cx="' + x.toFixed(1) + '" cy="' + Math.max(20, Math.min(170, y)).toFixed(1) + '" r="3" fill="#6ea8fe"/>';
            }).join('')}
            <text x="100" y="195" fill="#ffb86c" text-anchor="middle" font-size="13" font-weight="600">${label}</text>
          </g>
        `).join('')}
      </svg>
      <div class="diagram-caption">Από αριστερά: θετική, καμία, αρνητική συσχέτιση</div>
    </div>

    <div class="callout warn">
      <div class="callout-title">⚠️ Correlation ≠ Causation</div>
      Οι πωλήσεις παγωτών συσχετίζονται με πνιγμούς. Δεν σημαίνει ότι το παγωτό προκαλεί πνιγμούς — και τα δύο εξαρτώνται από τη <em>ζέστη</em>.
    </div>

    <h2>Outliers</h2>
    <p>Ακραίες τιμές μπορεί να είναι:</p>
    <ul>
      <li>🐛 Bug στα δεδομένα (π.χ. ηλικία = 999)</li>
      <li>📊 Πραγματικά ακραία περιστατικά (π.χ. πλούσιος πελάτης)</li>
      <li>🎯 Αυτό που θες να προβλέψεις (π.χ. απάτη)</li>
    </ul>
    <p>Πώς τα βρίσκεις: τιμές που είναι &gt; 3 standard deviations από το μέσο, ή έξω από [Q1-1.5·IQR, Q3+1.5·IQR].</p>

    <h2>Practical Workflow σε Python</h2>
    <pre><code>df.shape          # πόσες γραμμές/στήλες
df.head()         # πρώτες 5 γραμμές
df.dtypes         # τύποι στηλών
df.isnull().sum() # missing values ανά στήλη
df.describe()     # statistics όλων των αριθμητικών
df.corr()         # συσχέτιση μεταξύ στηλών</code></pre>

    <div class="quiz" data-quiz='{"q":"Έχεις στήλη ηλικίας με mean=35, median=32, max=999. Τι κάνεις;","options":["Καταγράφω αυτό το dataset, δεν χρειάζεται καθάρισμα","Ψάχνω την τιμή 999 — μάλλον είναι κωδικός για missing","Διαγράφω τη στήλη"],"answer":1,"explain":"Η τιμή 999 σε ηλικία είναι ύποπτη. Συχνά παλιότερα systems χρησιμοποιούσαν 999 ή -1 για missing values. Διόρθωσέ το πρώτα."}'></div>
  `,
  onMount: () => {
    const canvas = document.getElementById('eda-canvas');
    const distSel = document.getElementById('eda-dist');
    const binsSlider = document.getElementById('eda-bins');
    const binsVal = document.getElementById('eda-bins-val');
    if (!canvas) return;

    function genData(type) {
      const data = [];
      for (let i = 0; i < 1000; i++) {
        if (type === 'normal') {
          const u1 = Math.random(), u2 = Math.random();
          data.push(Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2) * 15 + 50);
        } else if (type === 'skewed') {
          data.push(Math.exp(Math.random() * 3) + 10);
        } else if (type === 'bimodal') {
          const u1 = Math.random(), u2 = Math.random();
          const z = Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2) * 8;
          data.push(z + (Math.random() < 0.5 ? 30 : 70));
        } else {
          data.push(Math.random() * 100);
        }
      }
      return data;
    }

    function draw() {
      const data = genData(distSel.value);
      const bins = +binsSlider.value;
      const min = Math.min(...data), max = Math.max(...data);
      const binWidth = (max - min) / bins;
      const counts = Array(bins).fill(0);
      data.forEach(v => {
        const idx = Math.min(bins - 1, Math.floor((v - min) / binWidth));
        counts[idx]++;
      });
      const maxCount = Math.max(...counts);

      const ctx = canvas.getContext('2d');
      const w = canvas.width, h = canvas.height;
      ctx.fillStyle = '#1a2128'; ctx.fillRect(0, 0, w, h);
      const pad = 30;
      const barWidth = (w - pad * 2) / bins;
      counts.forEach((c, i) => {
        const barHeight = (c / maxCount) * (h - pad * 2);
        ctx.fillStyle = '#6ea8fe';
        ctx.fillRect(pad + i * barWidth + 1, h - pad - barHeight, barWidth - 2, barHeight);
      });
      ctx.strokeStyle = '#8b98a9'; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(pad, h - pad); ctx.lineTo(w - pad, h - pad); ctx.stroke();

      const mean = data.reduce((a, b) => a + b, 0) / data.length;
      const sorted = [...data].sort((a, b) => a - b);
      const median = sorted[Math.floor(sorted.length / 2)];
      ctx.fillStyle = '#ffb86c';
      ctx.font = 'bold 12px sans-serif';
      ctx.fillText(`mean: ${mean.toFixed(1)}  median: ${median.toFixed(1)}  bins: ${bins}`, pad + 4, 18);
    }

    distSel.addEventListener('change', draw);
    binsSlider.addEventListener('input', () => { binsVal.textContent = binsSlider.value; draw(); });
    draw();
  }
},

// =============================================================
// 9. Feature Engineering
// =============================================================
{
  title: "Feature Engineering",
  subtitle: "Συχνά το πιο σημαντικό κομμάτι. Καλά features > φανταχτερό μοντέλο.",
  content: `
    <p>Στις περισσότερες πραγματικές περιπτώσεις, αν δύο ομάδες λύνουν το ίδιο πρόβλημα, αυτή με τα <strong>καλύτερα features</strong> κερδίζει — όχι αυτή με το πιο μεγάλο μοντέλο.</p>

    <div class="callout tip">
      <div class="callout-title">🎯 Ο κανόνας του 80/20</div>
      80% του χρόνου σε ένα ML project = data + features. 20% = μοντέλο.
    </div>

    <h2>1. Numerical Scaling</h2>
    <p>Πρόβλημα: ένα feature 0-1, άλλο 0-100.000. Το μοντέλο δίνει υπερβολική σημασία στο μεγάλο.</p>
    <table>
      <thead><tr><th>Τεχνική</th><th>Φόρμουλα</th><th>Πότε</th></tr></thead>
      <tbody>
        <tr><td>Min-Max Scaling</td><td>(x - min) / (max - min)</td><td>Όταν θες τιμές 0-1</td></tr>
        <tr><td>Standardization</td><td>(x - mean) / std</td><td>Default — δουλεύει σχεδόν παντού</td></tr>
        <tr><td>Log Transform</td><td>log(x + 1)</td><td>Skewed data (μισθοί, τιμές, views)</td></tr>
      </tbody>
    </table>

    <h2>2. Categorical → Numbers</h2>
    <p>Τα μοντέλα δεν καταλαβαίνουν «κόκκινο» ή «μπλε». Πρέπει να τα μετατρέψεις.</p>

    <h3>One-Hot Encoding</h3>
    <p>Φτιάχνεις μία στήλη ανά κατηγορία:</p>
    <table>
      <thead><tr><th>Πριν</th><th colspan="3">Μετά</th></tr><tr><th>χρώμα</th><th>χρώμα_κόκκινο</th><th>χρώμα_μπλε</th><th>χρώμα_πράσινο</th></tr></thead>
      <tbody>
        <tr><td>κόκκινο</td><td>1</td><td>0</td><td>0</td></tr>
        <tr><td>μπλε</td><td>0</td><td>1</td><td>0</td></tr>
        <tr><td>πράσινο</td><td>0</td><td>0</td><td>1</td></tr>
      </tbody>
    </table>

    <div class="callout warn">
      <div class="callout-title">⚠️ Μην κάνεις απλό label encoding (κόκκινο=1, μπλε=2, πράσινο=3)</div>
      Το μοντέλο θα νομίσει ότι «πράσινο» είναι 3× «κόκκινο» — που δεν έχει νόημα.
    </div>

    <h3>Target Encoding (για high-cardinality)</h3>
    <p>Όταν έχεις χιλιάδες κατηγορίες (π.χ. ZIP codes), το one-hot εκρήγνυται. Αντικαθιστάς κάθε κατηγορία με τον <em>μέσο όρο του target</em> για αυτή την κατηγορία.</p>

    <h2>3. Από Ημερομηνίες</h2>
    <p>Ένα <code>2024-03-15 14:30:00</code> είναι άχρηστο για το μοντέλο. Σπάσε το:</p>
    <pre><code>year       → 2024
month      → 3
day        → 15
hour       → 14
dayofweek  → 4 (Παρασκευή)
is_weekend → 0
season     → winter
days_since → 90 (από αρχή έτους)</code></pre>

    <div class="example-box">
      <h4>🛒 Παράδειγμα: πρόβλεψη πωλήσεων</h4>
      <p>Η μέρα της εβδομάδας είναι τεράστιο feature — οι πωλήσεις τα Σαββατοκύριακα είναι εντελώς διαφορετικές από καθημερινές. Χωρίς αυτό το feature, το μοντέλο δεν θα το πιάσει ποτέ.</p>
    </div>

    <h2>4. Interaction Features</h2>
    <p>Συνδύασε δύο features σε ένα νέο που έχει νόημα:</p>
    <ul>
      <li><code>τιμή / m²</code> — αξία ανά τετραγωνικό</li>
      <li><code>έσοδα - έξοδα</code> — κέρδος</li>
      <li><code>ταχύτητα × χρόνος</code> — απόσταση</li>
      <li><code>BMI = βάρος / ύψος²</code> — δείκτης σώματος</li>
    </ul>

    <h2>5. Domain Knowledge Features</h2>
    <p>Η πιο πολύτιμη κατηγορία. Γνώση από τον τομέα.</p>
    <div class="cards">
      <div class="card">
        <span class="icon">🏠</span>
        <h4>Real Estate</h4>
        <p>Απόσταση από κέντρο, έχει θέα, όροφος / σύνολο ορόφων.</p>
      </div>
      <div class="card">
        <span class="icon">💳</span>
        <h4>Fraud Detection</h4>
        <p>Συναλλαγές την τελευταία ώρα, χώρες σε 24h, διαφορά από συνήθη ποσά.</p>
      </div>
      <div class="card">
        <span class="icon">📺</span>
        <h4>Recommendation</h4>
        <p>Μέσος βαθμολόγησης χρήστη, δημοτικότητα ταινίας τον τελευταίο μήνα.</p>
      </div>
    </div>

    <h2>6. Text → Numbers (intro)</h2>
    <ul>
      <li><strong>Bag of Words</strong>: μετράς πόσες φορές εμφανίζεται κάθε λέξη</li>
      <li><strong>TF-IDF</strong>: πιο smart — δίνει βάρος σε σπάνιες αλλά σημαντικές λέξεις</li>
      <li><strong>Embeddings</strong>: σύγχρονη προσέγγιση (Word2Vec, BERT) — οι λέξεις γίνονται διανύσματα</li>
    </ul>

    <h2>Checklist Feature Engineering</h2>
    <pre><code>□ Έχω scaling στα numerical features;
□ Έχω encoding στα categorical;
□ Έχω σπάσει τις ημερομηνίες σε components;
□ Υπάρχουν λογικά interactions;
□ Έχω σκεφτεί feature από domain knowledge;
□ Δεν έχω data leakage (δες debugging lesson);</code></pre>

    <div class="quiz" data-quiz='{"q":"Έχεις στήλη «χώρα» με 200 διαφορετικές χώρες. Τι encoding;","options":["One-hot — δημιουργώ 200 στήλες","Target encoding — αντικαθιστώ με μέσο target","Label encoding — αριθμοί 1-200"],"answer":1,"explain":"200 στήλες one-hot είναι υπερβολικά αραιές. Target encoding κρατάει 1 στήλη και διατηρεί χρήσιμη πληροφορία."}'></div>
  `
},

// =============================================================
// 10. Decision Trees & Random Forests
// =============================================================
{
  title: "Decision Trees & Random Forests",
  subtitle: "Διαφορετική προσέγγιση από νευρωνικά — γρήγορη, ερμηνεύσιμη, ισχυρή.",
  content: `
    <p>Όχι όλα τα προβλήματα χρειάζονται deep learning. Για ταμπουλικά δεδομένα (πίνακες/CSV), τα <strong>tree-based μοντέλα</strong> συχνά κερδίζουν τα νευρωνικά. Είναι γρήγορα, δεν θέλουν scaling, και μπορείς να δεις γιατί παίρνουν τις αποφάσεις τους.</p>

    <h2>Decision Tree — η ιδέα</h2>
    <p>Ένα δέντρο αποφάσεων είναι σαν παιχνίδι «20 ερωτήσεων». Κάθε κόμβος ρωτάει κάτι, οδηγείς αριστερά ή δεξιά, μέχρι να φτάσεις σε φύλλο = πρόβλεψη.</p>

    <div class="diagram">
      <svg viewBox="0 0 500 280" width="500">
        <rect x="180" y="10" width="140" height="40" fill="#1e2630" stroke="#6ea8fe" stroke-width="2" rx="6"/>
        <text x="250" y="35" fill="#e6edf3" text-anchor="middle" font-size="13" font-weight="600">Ηλικία &gt; 30;</text>

        <line x1="220" y1="50" x2="120" y2="100" stroke="#8b98a9"/>
        <line x1="280" y1="50" x2="380" y2="100" stroke="#8b98a9"/>
        <text x="160" y="80" fill="#50fa7b" font-size="11">ΝΑΙ</text>
        <text x="335" y="80" fill="#ff5555" font-size="11">ΟΧΙ</text>

        <rect x="50" y="100" width="140" height="40" fill="#1e2630" stroke="#bd93f9" stroke-width="2" rx="6"/>
        <text x="120" y="125" fill="#e6edf3" text-anchor="middle" font-size="13" font-weight="600">Μισθός &gt; 2K;</text>

        <rect x="310" y="100" width="140" height="40" fill="#1e2630" stroke="#bd93f9" stroke-width="2" rx="6"/>
        <text x="380" y="125" fill="#e6edf3" text-anchor="middle" font-size="13" font-weight="600">Φοιτητής;</text>

        <line x1="100" y1="140" x2="50" y2="190" stroke="#8b98a9"/>
        <line x1="150" y1="140" x2="200" y2="190" stroke="#8b98a9"/>
        <line x1="360" y1="140" x2="310" y2="190" stroke="#8b98a9"/>
        <line x1="410" y1="140" x2="460" y2="190" stroke="#8b98a9"/>

        <rect x="10" y="190" width="80" height="35" fill="#50fa7b" rx="6"/>
        <text x="50" y="213" fill="#000" text-anchor="middle" font-size="12" font-weight="700">Δάνειο ✓</text>

        <rect x="160" y="190" width="80" height="35" fill="#ff5555" rx="6"/>
        <text x="200" y="213" fill="#000" text-anchor="middle" font-size="12" font-weight="700">Δάνειο ✗</text>

        <rect x="270" y="190" width="80" height="35" fill="#ff5555" rx="6"/>
        <text x="310" y="213" fill="#000" text-anchor="middle" font-size="12" font-weight="700">Δάνειο ✗</text>

        <rect x="420" y="190" width="80" height="35" fill="#50fa7b" rx="6"/>
        <text x="460" y="213" fill="#000" text-anchor="middle" font-size="12" font-weight="700">Δάνειο ✓</text>

        <text x="250" y="265" fill="#8b98a9" text-anchor="middle" font-size="11" font-style="italic">Παράδειγμα: έγκριση τραπεζικού δανείου</text>
      </svg>
      <div class="diagram-caption">Ένα decision tree μπορείς να το διαβάσεις σαν flowchart.</div>
    </div>

    <h2>Πώς διαλέγει το split;</h2>
    <p>Δοκιμάζει όλους τους πιθανούς διαχωρισμούς και διαλέγει αυτόν που μειώνει περισσότερο την <strong>«αταξία»</strong> (Gini impurity ή entropy). Στόχος: μετά το split, οι δύο πλευρές να είναι πιο «καθαρές».</p>

    <pre><code>Πριν το split: 50% ναι, 50% όχι (μέγιστη αταξία)
Μετά: αριστερά 90% ναι, δεξιά 80% όχι ✓ (καλό split)</code></pre>

    <h3>Pros &amp; Cons</h3>
    <table>
      <thead><tr><th>👍 Pros</th><th>👎 Cons</th></tr></thead>
      <tbody>
        <tr><td>Ερμηνεύσιμα — βλέπεις γιατί</td><td>Overfit εύκολα (ένα δέντρο μόνο)</td></tr>
        <tr><td>Δεν θέλουν scaling</td><td>Μη σταθερά — μικρή αλλαγή δεδομένων → πολύ διαφορετικό δέντρο</td></tr>
        <tr><td>Χειρίζονται mixed types (αριθμοί + κατηγορίες)</td><td>Δυσκολεύονται με γραμμικές σχέσεις</td></tr>
      </tbody>
    </table>

    <h2>Random Forest — η εξέλιξη</h2>
    <p>Αντί για ένα δέντρο, εκπαιδεύεις <strong>πολλά διαφορετικά</strong> δέντρα και τα ψηφίζεις:</p>
    <ul>
      <li>Κάθε δέντρο βλέπει διαφορετικό υποσύνολο δεδομένων (bagging)</li>
      <li>Κάθε split βλέπει διαφορετικό υποσύνολο features</li>
      <li>Τελική πρόβλεψη = πλειοψηφία (classification) ή μέσος όρος (regression)</li>
    </ul>

    <div class="diagram">
      <svg viewBox="0 0 500 200" width="500">
        ${[0,1,2,3].map(i => `
          <g transform="translate(${30 + i*115},20)">
            <circle cx="40" cy="20" r="10" fill="#6ea8fe"/>
            <line x1="40" y1="30" x2="20" y2="55" stroke="#8b98a9"/>
            <line x1="40" y1="30" x2="60" y2="55" stroke="#8b98a9"/>
            <circle cx="20" cy="65" r="8" fill="#bd93f9"/>
            <circle cx="60" cy="65" r="8" fill="#bd93f9"/>
            <line x1="20" y1="73" x2="10" y2="95" stroke="#8b98a9"/>
            <line x1="20" y1="73" x2="30" y2="95" stroke="#8b98a9"/>
            <line x1="60" y1="73" x2="50" y2="95" stroke="#8b98a9"/>
            <line x1="60" y1="73" x2="70" y2="95" stroke="#8b98a9"/>
            <circle cx="10" cy="105" r="6" fill="${i % 2 ? '#50fa7b' : '#ff5555'}"/>
            <circle cx="30" cy="105" r="6" fill="${i % 2 ? '#ff5555' : '#50fa7b'}"/>
            <circle cx="50" cy="105" r="6" fill="${i < 2 ? '#50fa7b' : '#ff5555'}"/>
            <circle cx="70" cy="105" r="6" fill="${i < 2 ? '#ff5555' : '#50fa7b'}"/>
            <text x="40" y="135" fill="#8b98a9" text-anchor="middle" font-size="11">Δέντρο ${i+1}</text>
            <text x="40" y="155" fill="${['#50fa7b','#ff5555','#50fa7b','#50fa7b'][i]}" text-anchor="middle" font-size="12" font-weight="600">${['ναι','όχι','ναι','ναι'][i]}</text>
          </g>
        `).join('')}
        <text x="250" y="195" fill="#ffb86c" text-anchor="middle" font-size="13" font-weight="600">3 ναι, 1 όχι → Πρόβλεψη: ναι</text>
      </svg>
      <div class="diagram-caption">Random Forest: πολλά δέντρα ψηφίζουν. Σπάνια overfit.</div>
    </div>

    <h2>Boosting — η επόμενη γενιά</h2>
    <p>Αντί να εκπαιδεύεις δέντρα ανεξάρτητα, τα φτιάχνεις <strong>σε σειρά</strong> — κάθε νέο δέντρο διορθώνει τα λάθη των προηγούμενων.</p>
    <ul>
      <li><strong>XGBoost</strong> — ο «βασιλιάς» σε Kaggle competitions</li>
      <li><strong>LightGBM</strong> — γρηγορότερο για μεγάλα datasets</li>
      <li><strong>CatBoost</strong> — ωραίο με πολλά categorical features</li>
    </ul>

    <div class="callout tip">
      <div class="callout-title">💡 Ποιο να διαλέξω;</div>
      <ul style="margin-top:6px">
        <li><strong>Tabular data &lt; 100k γραμμές</strong> → ξεκίνα με Random Forest ή XGBoost</li>
        <li><strong>Εικόνες, κείμενο, ήχος</strong> → Neural Networks</li>
        <li><strong>Θες ερμηνευσιμότητα</strong> → Decision Tree (ένα μικρό δέντρο)</li>
      </ul>
    </div>

    <h2>Feature Importance — bonus</h2>
    <p>Τα tree-based μοντέλα σου λένε ποια features ήταν πιο σημαντικά. Πολύτιμη πληροφορία.</p>

    <pre><code>Feature Importance:
1. ηλικία         0.32  ████████
2. μισθός         0.28  ███████
3. χρόνια εργασ.  0.18  ████
4. φύλο           0.05  █
5. πόλη           0.02</code></pre>

    <div class="quiz" data-quiz='{"q":"Έχεις CSV με 50.000 γραμμές, 30 στήλες (μικτές), προβλέπεις απάτη. Τι ξεκινάς πρώτο;","options":["Deep neural network 10 layers","XGBoost ή Random Forest","Linear regression"],"answer":1,"explain":"Για tabular data μεσαίου μεγέθους, τα boosted trees είναι σχεδόν πάντα η καλύτερη πρώτη επιλογή. Γρήγορα, ισχυρά, χωρίς πολλή προεπεξεργασία."}'></div>
  `
},

// =============================================================
// 11. Debugging
// =============================================================
{
  title: "Debugging — Όταν κάτι δεν δουλεύει",
  subtitle: "Τα συχνότερα προβλήματα και πώς να τα εντοπίσεις.",
  content: `
    <p>Το μοντέλο σου δεν δουλεύει. Πριν αλλάξεις 50 πράγματα, διέγνωσε. Εδώ είναι τα 6 πιο κοινά προβλήματα και τι σημαίνουν.</p>

    <h2>Σύμπτωμα 1: Loss δεν πέφτει</h2>
    <div class="example-box">
      <h4>🔍 Πιθανές αιτίες:</h4>
      <ul>
        <li><strong>Learning rate πολύ μικρό</strong> → δοκίμασε ×10</li>
        <li><strong>Learning rate πολύ μεγάλο</strong> → το loss «πηδάει» → δοκίμασε ÷10</li>
        <li><strong>Δεδομένα δεν είναι normalized</strong> → scaling</li>
        <li><strong>Bug στη συνάρτηση loss</strong> → χρησιμοποιείς σωστή; (MSE για regression, cross-entropy για classification)</li>
        <li><strong>Activation στο output λάθος</strong> → softmax για multi-class, sigmoid για binary, καμία για regression</li>
      </ul>
    </div>

    <h2>Σύμπτωμα 2: Loss = NaN</h2>
    <div class="example-box">
      <h4>🔍 Σχεδόν πάντα:</h4>
      <ul>
        <li><strong>Learning rate πολύ μεγάλο</strong> → exploding gradients → μείωσέ το</li>
        <li><strong>Διαίρεση με μηδέν</strong> κάπου στα features ή loss</li>
        <li><strong>Log(0)</strong> σε cross-entropy → πρόσθεσε μικρό epsilon</li>
        <li><strong>NaN/Inf στα δεδομένα</strong> → καθάρισε τα δεδομένα πρώτα</li>
      </ul>
    </div>

    <h2>Σύμπτωμα 3: Train ✓ Test ✗ (Overfitting)</h2>
    <p>Train accuracy 99%, test accuracy 65%. Είδαμε αυτό στο μάθημα του Overfitting.</p>
    <p><strong>Λύσεις:</strong> dropout, regularization, περισσότερα δεδομένα, μικρότερο μοντέλο, early stopping.</p>

    <h2>Σύμπτωμα 4: Train ✗ Test ✗ (Underfitting)</h2>
    <p>Train accuracy 60%, test accuracy 58%. Το μοντέλο δεν μαθαίνει αρκετά.</p>
    <ul>
      <li><strong>Πιο μεγάλο μοντέλο</strong> (περισσότερα layers/neurons)</li>
      <li><strong>Καλύτερα features</strong> (feature engineering)</li>
      <li><strong>Περισσότερα epochs</strong></li>
      <li><strong>Τα δεδομένα δεν περιέχουν τη σχέση</strong> που ψάχνεις (πιο σπάνιο αλλά συμβαίνει)</li>
    </ul>

    <h2>Σύμπτωμα 5: Class Imbalance</h2>
    <div class="callout warn">
      <div class="callout-title">⚠️ 99% accuracy αλλά μηδενικό recall</div>
      Έχεις 99% κανονικά emails και 1% spam. Το μοντέλο μαθαίνει «πάντα μη-spam» και πετυχαίνει 99% accuracy χωρίς να πιάνει τίποτα.
    </div>
    <p><strong>Λύσεις:</strong></p>
    <ul>
      <li>Χρησιμοποίησε <strong>F1, precision, recall</strong> αντί accuracy</li>
      <li><strong>Class weights</strong> — δίνεις μεγαλύτερο βάρος στη μειονότητα</li>
      <li><strong>Oversampling</strong> (SMOTE) — αντίγραφα/συνθετικά της μειονότητας</li>
      <li><strong>Undersampling</strong> — λιγότερα από την πλειοψηφία</li>
    </ul>

    <h2>🚨 Σύμπτωμα 6: Data Leakage (το πιο επικίνδυνο)</h2>
    <p>Παίρνεις 99% accuracy και πανηγυρίζεις. Στην παραγωγή πέφτει στο 60%. Έχεις leakage.</p>

    <div class="example-box">
      <h4>📖 Παράδειγμα leakage:</h4>
      <p>Προβλέπεις ποιοι θα ακυρώσουν συνδρομή. Στα features σου έχεις «μέρες έως ακύρωση» — πληροφορία που <em>δεν θα έχεις</em> τη στιγμή της πρόβλεψης. Το μοντέλο «βλέπει το μέλλον» στο training αλλά αποτυγχάνει στην παραγωγή.</p>
    </div>

    <h3>Πώς να το αποφύγεις:</h3>
    <ul>
      <li>Ρώτα: «Στη στιγμή της πρόβλεψης, θα έχω αυτό το feature;»</li>
      <li>Σπάσε train/test <strong>πρώτα</strong>, μετά κάνε scaling/encoding</li>
      <li>Σε χρονοσειρές: μην χρησιμοποιείς μέλλον για να προβλέψεις παρελθόν</li>
      <li>Πρόσεχε με aggregations που χρησιμοποιούν όλο το dataset</li>
    </ul>

    <h2>Διαγνωστικός Οδηγός</h2>
    <div class="widget">
      <div class="widget-title">🩺 Επίλεξε σύμπτωμα — δες διάγνωση</div>
      <div class="input-row">
        <label>Τι παρατηρείς:</label>
        <select id="dbg-symptom">
          <option value="">— διάλεξε —</option>
          <option value="1">Loss δεν αλλάζει καθόλου</option>
          <option value="2">Loss είναι NaN από την αρχή</option>
          <option value="3">Train acc 99%, Test acc 60%</option>
          <option value="4">Train acc 55%, Test acc 54%</option>
          <option value="5">Accuracy 98% αλλά recall 5%</option>
          <option value="6">Loss πέφτει χαοτικά πάνω-κάτω</option>
          <option value="7">Test acc 95% στο dev, 60% στην παραγωγή</option>
        </select>
      </div>
      <div class="result-box" id="dbg-result" style="display:none"></div>
    </div>

    <h2>General Debugging Checklist</h2>
    <pre><code>□ Είναι σωστή η loss function για το πρόβλημα;
□ Είναι σωστή η activation στο output layer;
□ Είναι normalized τα features;
□ Έχω σπάσει train/test ΠΡΙΝ από scaling;
□ Δεν υπάρχει feature που «βλέπει το μέλλον»;
□ Είναι ισορροπημένες οι κλάσεις;
□ Έχω δοκιμάσει διαφορετικά learning rates;
□ Έχω overfit ή underfit;
□ Είναι το test set αντιπροσωπευτικό της παραγωγής;</code></pre>

    <div class="callout tip">
      <div class="callout-title">💡 Sanity check</div>
      Πάντα δοκίμασε ένα τετριμμένο baseline πρώτα: «πάντα η πιο συχνή κατηγορία» ή «πάντα ο μέσος όρος». Αν το μοντέλο σου δεν το χτυπάει, κάτι πάει στραβά.
    </div>

    <div class="quiz" data-quiz='{"q":"Train: 95%, Test: 94%, αλλά Production: 60%. Τι έγινε;","options":["Overfitting","Πιθανώς data leakage ή το test set δεν έμοιαζε στην παραγωγή","Underfitting"],"answer":1,"explain":"Όταν train ≈ test ≈ καλό αλλά production = κακό, το test set δεν αντιπροσώπευε την παραγωγή — είτε λόγω leakage, είτε γιατί τα δεδομένα παραγωγής έχουν αλλάξει (drift)."}'></div>
  `,
  onMount: () => {
    const sel = document.getElementById('dbg-symptom');
    const res = document.getElementById('dbg-result');
    if (!sel) return;
    const diagnoses = {
      '1': '<strong>Loss σταθερό:</strong> Συνήθως learning rate πολύ μικρό, ή τα weights είναι «νεκρά» (όλα μηδέν). Δοκίμασε LR ×10. Έλεγξε ότι τα δεδομένα όντως φτάνουν στο μοντέλο.',
      '2': '<strong>NaN από αρχή:</strong> Μάλλον LR υπερβολικά μεγάλο (exploding gradients) ή έχεις NaN στα δεδομένα. Έλεγξε <code>data.isnull().sum()</code> και μείωσε LR.',
      '3': '<strong>Overfitting:</strong> Πρόσθεσε dropout (0.2-0.5), L2 regularization, μείωσε layers/neurons, ή πάρε περισσότερα δεδομένα. Δοκίμασε early stopping.',
      '4': '<strong>Underfitting:</strong> Πιο μεγάλο μοντέλο, καλύτερα features, περισσότερα epochs. Έλεγξε αν τα features περιέχουν αρκετή πληροφορία.',
      '5': '<strong>Class imbalance:</strong> Το μοντέλο μαθαίνει την πλειοψηφία. Χρησιμοποίησε class weights, oversampling (SMOTE), ή αλλαγή metric (F1 αντί accuracy).',
      '6': '<strong>Χαοτικό loss:</strong> LR πολύ μεγάλο. Μείωσέ το ÷10. Επίσης δοκίμασε batch size μεγαλύτερο για πιο σταθερό gradient.',
      '7': '<strong>Distribution shift ή leakage:</strong> Είτε το production data είναι διαφορετικό από το training (drift), είτε στο training είχες feature που δεν θα έχεις στην παραγωγή. Έλεγξε όλα τα features ξεχωριστά.'
    };
    sel.addEventListener('change', () => {
      if (!sel.value) { res.style.display = 'none'; return; }
      res.style.display = 'block';
      res.innerHTML = '🩺 ' + diagnoses[sel.value];
    });
  }
},

// =============================================================
// 12. Browser to Python
// =============================================================
{
  title: "Από Browser σε Python",
  subtitle: "Ίδιες έννοιες, αλλά τώρα με τα εργαλεία της πραγματικής αγοράς.",
  content: `
    <p>Όλα όσα έμαθες δουλεύουν με τον ίδιο τρόπο σε Python. Εκεί ζει το 95% των ML projects. Δες τα ίδια πράγματα με τα κανονικά εργαλεία.</p>

    <h2>Γιατί Python;</h2>
    <div class="cards">
      <div class="card">
        <span class="icon">🐼</span>
        <h4>pandas</h4>
        <p>Χειρισμός tabular δεδομένων. Σαν Excel σε steroids.</p>
      </div>
      <div class="card">
        <span class="icon">🔬</span>
        <h4>scikit-learn</h4>
        <p>Όλα τα κλασικά μοντέλα (linear, trees, forests, k-means) σε ένα πακέτο.</p>
      </div>
      <div class="card">
        <span class="icon">🧠</span>
        <h4>PyTorch / TensorFlow</h4>
        <p>Για deep learning, εικόνες, NLP.</p>
      </div>
      <div class="card">
        <span class="icon">📊</span>
        <h4>matplotlib / seaborn</h4>
        <p>Visualization — απαραίτητο για EDA.</p>
      </div>
    </div>

    <h2>Setup σε 5 λεπτά</h2>
    <p>Δύο επιλογές:</p>
    <h3>A) Online (συστήνεται για αρχή)</h3>
    <ul>
      <li><strong>Google Colab</strong> — colab.research.google.com — δωρεάν Jupyter notebooks με GPU. Δεν εγκαθιστάς τίποτα.</li>
      <li><strong>Kaggle Notebooks</strong> — kaggle.com/code — datasets + GPU όλα μαζί.</li>
    </ul>

    <h3>B) Local</h3>
    <pre><code># Εγκατάσταση Anaconda (περιέχει όλα όσα χρειάζεσαι)
# Από anaconda.com → download → install

# Ή pip:
pip install pandas scikit-learn matplotlib jupyter
jupyter notebook</code></pre>

    <h2>Pandas — τα βασικά</h2>
    <pre><code>import pandas as pd

# Φόρτωση CSV
df = pd.read_csv('data.csv')

# Εξερεύνηση
df.head()                    # πρώτες 5 γραμμές
df.shape                     # (γραμμές, στήλες)
df.dtypes                    # τύποι στηλών
df.describe()                # statistics
df.isnull().sum()            # missing values

# Φιλτράρισμα
df[df['ηλικία'] > 30]
df[(df['μισθός'] > 2000) &amp; (df['πόλη'] == 'Αθήνα')]

# Νέα στήλη
df['μισθός_log'] = np.log(df['μισθός'] + 1)

# Group by
df.groupby('πόλη')['μισθός'].mean()</code></pre>

    <h2>Ένα ολόκληρο ML project σε 15 γραμμές</h2>
    <pre><code>import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import classification_report

# 1. Load
df = pd.read_csv('data.csv')

# 2. Features &amp; label
X = df.drop('label', axis=1)
y = df['label']

# 3. Split
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42
)

# 4. Train
model = RandomForestClassifier(n_estimators=100)
model.fit(X_train, y_train)

# 5. Evaluate
preds = model.predict(X_test)
print(classification_report(y_test, preds))

# 6. Predict on new data
new_sample = [[25, 50000, 1]]
print(model.predict(new_sample))</code></pre>

    <p>Αυτό είναι. 15 γραμμές κάνουν αυτό που στο TF.js πήρε δεκάδες γραμμές. Γι αυτό όλος ο κόσμος χρησιμοποιεί scikit-learn.</p>

    <h2>Side-by-Side: ίδιες έννοιες</h2>
    <table>
      <thead><tr><th>Concept</th><th>Browser (TF.js)</th><th>Python (sklearn)</th></tr></thead>
      <tbody>
        <tr><td>Φόρτωση</td><td>FileReader + parse</td><td><code>pd.read_csv()</code></td></tr>
        <tr><td>Split</td><td>χειροκίνητα</td><td><code>train_test_split()</code></td></tr>
        <tr><td>Scaling</td><td>χειροκίνητα</td><td><code>StandardScaler()</code></td></tr>
        <tr><td>Train Linear</td><td>tf.sequential()</td><td><code>LinearRegression()</code></td></tr>
        <tr><td>Train Tree</td><td>—</td><td><code>RandomForestClassifier()</code></td></tr>
        <tr><td>Metrics</td><td>χειροκίνητα</td><td><code>classification_report()</code></td></tr>
      </tbody>
    </table>

    <h2>Κρίσιμο: scikit-learn cheatsheet</h2>
    <pre><code># Preprocessing
from sklearn.preprocessing import StandardScaler, OneHotEncoder
from sklearn.impute import SimpleImputer

# Models — απλά δοκίμασε πολλά!
from sklearn.linear_model import LinearRegression, LogisticRegression
from sklearn.tree import DecisionTreeClassifier
from sklearn.ensemble import RandomForestClassifier, GradientBoostingClassifier
from sklearn.svm import SVC
from sklearn.neighbors import KNeighborsClassifier

# Όλα έχουν την ίδια διεπαφή:
model.fit(X_train, y_train)
predictions = model.predict(X_test)
score = model.score(X_test, y_test)</code></pre>

    <div class="callout tip">
      <div class="callout-title">🎯 Επόμενα βήματα</div>
      <ol style="margin-top:6px">
        <li>Άνοιξε Google Colab (δεν χρειάζεται εγκατάσταση)</li>
        <li>Πάρε ένα dataset από <code>kaggle.com/datasets</code></li>
        <li>Τρέξε το παραπάνω 15-line template</li>
        <li>Πειραματίσου</li>
      </ol>
    </div>

    <h2>Πηγές</h2>
    <ul>
      <li><strong>Kaggle Learn</strong> — kaggle.com/learn — δωρεάν, hands-on</li>
      <li><strong>scikit-learn docs</strong> — scikit-learn.org — από τα καλύτερα docs που υπάρχουν</li>
      <li><strong>Hands-On ML</strong> (Géron) — το βιβλίο που οι περισσότεροι συνιστούν</li>
      <li><strong>fast.ai</strong> — δωρεάν course, από πάνω προς τα κάτω</li>
    </ul>

    <div class="quiz" data-quiz='{"q":"Πού ξεκινάς το πρώτο σου Python ML project;","options":["Εγκαθιστώ Linux και compile-άρω από source","Google Colab — δωρεάν, χωρίς εγκατάσταση","Γράφω από μηδέν δικό μου ML framework"],"answer":1,"explain":"Colab = ανοίγεις browser, γράφεις κώδικα, τρέχει σε GPU της Google. Δεν υπάρχει πιο γρήγορη εκκίνηση."}'></div>
  `
},

// =============================================================
// 13. End-to-end Project
// =============================================================
{
  title: "Πλήρες Project: Από CSV σε Πρόβλεψη",
  subtitle: "Ένα ολόκληρο project βήμα-βήμα. Πρόβλεψη επιβίωσης Titanic — το «Hello World» του ML.",
  content: `
    <p>Ας περάσουμε όλο το pipeline σε ένα κλασικό dataset: <strong>Titanic</strong> — προέβλεψε ποιοι επιβάτες επέζησαν με βάση τα στοιχεία τους. Είναι μικρό, καθαρό, ιδανικό για να δεις πώς κουμπώνουν όλα μαζί.</p>

    <div class="callout tip">
      <div class="callout-title">📥 Δεδομένα</div>
      Κατέβασε δωρεάν από <code>kaggle.com/c/titanic/data</code> — αρχείο <code>train.csv</code>.
    </div>

    <h2>Βήμα 0: Καθόρισε το πρόβλημα</h2>
    <pre><code>Είσοδος: στοιχεία επιβάτη (φύλο, ηλικία, κλάση εισιτηρίου, ...)
Έξοδος: 0 (πέθανε) ή 1 (επέζησε)
Τύπος: Binary Classification
Metric: Accuracy (το dataset είναι σχετικά balanced)</code></pre>

    <h2>Βήμα 1: Load &amp; Πρώτη ματιά</h2>
    <pre><code>import pandas as pd

df = pd.read_csv('train.csv')
print(df.shape)        # (891, 12)
df.head()</code></pre>
    <table>
      <thead><tr><th>PassengerId</th><th>Survived</th><th>Pclass</th><th>Sex</th><th>Age</th><th>Fare</th></tr></thead>
      <tbody>
        <tr><td>1</td><td>0</td><td>3</td><td>male</td><td>22</td><td>7.25</td></tr>
        <tr><td>2</td><td>1</td><td>1</td><td>female</td><td>38</td><td>71.28</td></tr>
        <tr><td>3</td><td>1</td><td>3</td><td>female</td><td>26</td><td>7.92</td></tr>
      </tbody>
    </table>

    <h2>Βήμα 2: EDA</h2>
    <pre><code>df.isnull().sum()
# Age: 177 missing
# Cabin: 687 missing  ← πάρα πολλά, μάλλον drop
# Embarked: 2 missing

df['Survived'].value_counts(normalize=True)
# 0: 0.62, 1: 0.38 — αρκετά ισορροπημένο

df.groupby('Sex')['Survived'].mean()
# female: 0.74, male: 0.19  ← τεράστιο σήμα!

df.groupby('Pclass')['Survived'].mean()
# 1: 0.63, 2: 0.47, 3: 0.24  ← πάλι ισχυρό</code></pre>
    <p>Ήδη ξέρουμε ότι <em>φύλο</em> και <em>κλάση</em> είναι τεράστια features.</p>

    <h2>Βήμα 3: Cleaning</h2>
    <pre><code># Drop στήλες χωρίς προβλεπτική αξία ή με πάρα πολλά missing
df = df.drop(['PassengerId', 'Name', 'Ticket', 'Cabin'], axis=1)

# Συμπλήρωσε missing
df['Age'] = df['Age'].fillna(df['Age'].median())
df['Embarked'] = df['Embarked'].fillna(df['Embarked'].mode()[0])</code></pre>

    <h2>Βήμα 4: Feature Engineering</h2>
    <pre><code># Νέα feature: μέγεθος οικογένειας
df['FamilySize'] = df['SibSp'] + df['Parch'] + 1

# Νέα feature: είναι μόνος;
df['IsAlone'] = (df['FamilySize'] == 1).astype(int)

# Categorical → numerical (one-hot)
df = pd.get_dummies(df, columns=['Sex', 'Embarked'], drop_first=True)</code></pre>

    <h2>Βήμα 5: Split</h2>
    <pre><code>from sklearn.model_selection import train_test_split

X = df.drop('Survived', axis=1)
y = df['Survived']

X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42, stratify=y
)
# stratify=y → κρατάει την ίδια αναλογία κλάσεων σε train/test</code></pre>

    <h2>Βήμα 6: Δοκίμασε πολλά μοντέλα</h2>
    <pre><code>from sklearn.linear_model import LogisticRegression
from sklearn.tree import DecisionTreeClassifier
from sklearn.ensemble import RandomForestClassifier, GradientBoostingClassifier

models = {
    'Logistic': LogisticRegression(max_iter=1000),
    'Tree': DecisionTreeClassifier(max_depth=5),
    'Forest': RandomForestClassifier(n_estimators=200),
    'Boosting': GradientBoostingClassifier()
}

for name, model in models.items():
    model.fit(X_train, y_train)
    score = model.score(X_test, y_test)
    print(f'{name}: {score:.3f}')

# Logistic: 0.804
# Tree:     0.788
# Forest:   0.821
# Boosting: 0.832  ← νικητής</code></pre>

    <h2>Βήμα 7: Πιο βαθιά αξιολόγηση</h2>
    <pre><code>from sklearn.metrics import classification_report, confusion_matrix

best = models['Boosting']
preds = best.predict(X_test)

print(classification_report(y_test, preds))
#               precision  recall  f1-score
#   0 (πέθανε)     0.85     0.86    0.85
#   1 (επέζησε)    0.79     0.78    0.78

print(confusion_matrix(y_test, preds))
# [[95 15]    ← 95 σωστά πέθανε, 15 false positive
#  [15 54]]   ← 15 false negative, 54 σωστά επέζησε</code></pre>

    <h2>Βήμα 8: Feature Importance</h2>
    <pre><code>importance = pd.Series(
    best.feature_importances_,
    index=X_train.columns
).sort_values(ascending=False)

print(importance)
# Sex_male       0.45
# Fare           0.18
# Age            0.15
# Pclass         0.10
# FamilySize     0.06</code></pre>
    <p>Επιβεβαιώνει αυτό που υποπτευόμασταν στο EDA: φύλο και τιμή εισιτηρίου (κλάση) είναι κυρίαρχα.</p>

    <h2>Βήμα 9: Iteration (το αληθινό ML)</h2>
    <p>Πρώτη απόπειρα: 83%. Πώς πας στο 87%;</p>
    <ul>
      <li>🔧 Feature engineering: extract title από Name (Mr, Mrs, Miss, Master), bins ηλικίας</li>
      <li>🎛️ Hyperparameter tuning: <code>GridSearchCV</code> για να βρεις τα καλύτερα settings</li>
      <li>📚 Cross-validation: 5-fold αντί για ένα split — πιο αξιόπιστο</li>
      <li>🎯 Ensemble: συνδύασε πολλά μοντέλα (voting/stacking)</li>
    </ul>

    <pre><code>from sklearn.model_selection import GridSearchCV

params = {
    'n_estimators': [100, 200, 300],
    'max_depth': [3, 5, 7],
    'learning_rate': [0.01, 0.1, 0.2]
}
grid = GridSearchCV(GradientBoostingClassifier(), params, cv=5)
grid.fit(X_train, y_train)
print(grid.best_params_, grid.best_score_)</code></pre>

    <h2>Βήμα 10: Save &amp; Use</h2>
    <pre><code>import joblib

# Σώσε το μοντέλο
joblib.dump(best, 'titanic_model.pkl')

# Αργότερα...
model = joblib.load('titanic_model.pkl')
prediction = model.predict([[3, 22, 1, 0, 7.25, 1, 0, 0]])
print('Επέζησε:', bool(prediction[0]))</code></pre>

    <h2>🎓 Τώρα η σειρά σου</h2>
    <p>Πάρε ένα από αυτά τα beginner-friendly datasets και κάνε το ίδιο:</p>
    <div class="cards">
      <div class="card">
        <h4>🏠 House Prices</h4>
        <p>Regression. <code>kaggle.com/c/house-prices-advanced-regression-techniques</code></p>
      </div>
      <div class="card">
        <h4>🌸 Iris</h4>
        <p>Πιο εύκολο, classification 3 λουλουδιών. Built-in σε sklearn.</p>
      </div>
      <div class="card">
        <h4>🍷 Wine Quality</h4>
        <p>Regression ή classification. Μικρό, καθαρό.</p>
      </div>
      <div class="card">
        <h4>📧 SMS Spam</h4>
        <p>Text classification — η πρώτη γεύση NLP.</p>
      </div>
    </div>

    <h2>Workflow Recap</h2>
    <pre><code>1.  Όρισε το πρόβλημα (regression / classification, metric)
2.  Φόρτωσε &amp; ρίξε μια ματιά (head, shape, dtypes)
3.  EDA (statistics, distributions, correlations, missing)
4.  Cleaning (missing, outliers, duplicates)
5.  Feature engineering (encoding, scaling, νέα features)
6.  Train/test split (stratify αν imbalanced)
7.  Baseline + πολλά μοντέλα
8.  Αξιολόγηση (πέρα από accuracy: precision, recall, confusion matrix)
9.  Feature importance (κατάλαβε τι μαθαίνει το μοντέλο)
10. Iterate (FE, tuning, ensemble)
11. Save &amp; deploy</code></pre>

    <div class="callout tip">
      <div class="callout-title">🚀 Είσαι έτοιμος</div>
      Αν κατάλαβες αυτό το walkthrough, έχεις τη δομή για να φτιάξεις οποιοδήποτε ML project. Στο επόμενο μάθημα, εκπαίδευσε ένα μοντέλο με τα δικά σου δεδομένα στο playground!
    </div>

    <div class="quiz" data-quiz='{"q":"Σε ποιο βήμα κάνεις την περισσότερη δουλειά σε ένα πραγματικό project;","options":["Επιλογή αλγορίθμου","Cleaning + Feature Engineering","Hyperparameter tuning"],"answer":1,"explain":"Σε σχεδόν κάθε project, 70-80% του χρόνου πάει σε cleaning και feature engineering. Το μοντέλο είναι ο εύκολος ρόλος."}'></div>
  `
},

// =============================================================
// 14. Playground
// =============================================================
{
  title: "🚀 Playground: Φτιάξε το δικό σου μοντέλο",
  subtitle: "Όλα μαζί. Πραγματικό training στον browser με TensorFlow.js.",
  content: `
    <p>Ώρα να εφαρμόσεις όσα έμαθες. Αυτό το playground τρέχει <strong>πραγματικό</strong> TensorFlow στον browser σου — εκπαιδεύει νευρωνικό δίκτυο πάνω σε δεδομένα και βλέπεις live το loss να πέφτει.</p>

    <h2>Βήμα 1: Διάλεξε δεδομένα</h2>
    <div class="widget">
      <div class="input-row">
        <label>Dataset:</label>
        <select id="pg-dataset">
          <option value="houses">🏠 Τιμές σπιτιών (regression)</option>
          <option value="circles">⭕ Κύκλοι (classification)</option>
          <option value="xor">❌ XOR (μη-γραμμικό classification)</option>
          <option value="custom">📁 Δικό μου CSV</option>
        </select>
      </div>
      <div class="input-row" id="pg-csv-row" style="display:none">
        <label>CSV file:</label>
        <input type="file" id="pg-csv" accept=".csv"/>
      </div>
      <div id="pg-data-info" style="font-size:13px;color:var(--text-dim);margin-top:8px"></div>
      <canvas id="pg-data-canvas" class="chart" width="700" height="280" style="margin-top:10px;width:100%;height:280px"></canvas>
    </div>

    <h2>Βήμα 2: Στήσε το μοντέλο</h2>
    <div class="widget">
      <div class="input-row">
        <label>Hidden layers:</label>
        <input type="range" id="pg-layers" min="1" max="4" value="2"/>
        <span class="value" id="pg-layers-val">2</span>
      </div>
      <div class="input-row">
        <label>Neurons / layer:</label>
        <input type="range" id="pg-neurons" min="4" max="64" value="16" step="4"/>
        <span class="value" id="pg-neurons-val">16</span>
      </div>
      <div class="input-row">
        <label>Activation:</label>
        <select id="pg-activation">
          <option value="relu">ReLU (default)</option>
          <option value="tanh">Tanh</option>
          <option value="sigmoid">Sigmoid</option>
        </select>
      </div>
      <div class="input-row">
        <label>Learning rate:</label>
        <select id="pg-lr">
          <option value="0.0001">0.0001 (αργό)</option>
          <option value="0.001" selected>0.001 (default)</option>
          <option value="0.01">0.01</option>
          <option value="0.1">0.1 (γρήγορο/ασταθές)</option>
        </select>
      </div>
      <div class="input-row">
        <label>Epochs:</label>
        <input type="range" id="pg-epochs" min="10" max="200" value="80" step="10"/>
        <span class="value" id="pg-epochs-val">80</span>
      </div>
      <div class="input-row">
        <label>Batch size:</label>
        <select id="pg-batch">
          <option value="8">8</option>
          <option value="16">16</option>
          <option value="32" selected>32</option>
          <option value="64">64</option>
        </select>
      </div>
    </div>

    <h2>Βήμα 3: Train!</h2>
    <div class="widget">
      <button class="btn btn-primary" id="pg-train">▶ Ξεκίνα Εκπαίδευση</button>
      <button class="btn btn-secondary" id="pg-stop" disabled>⏹ Διακοπή</button>
      <div id="pg-status" style="margin-top:12px;font-size:14px;color:var(--text-dim)"></div>
      <canvas id="pg-loss-canvas" class="chart" width="700" height="240" style="margin-top:12px;width:100%;height:240px"></canvas>
    </div>

    <h2>Βήμα 4: Δοκίμασε προβλέψεις</h2>
    <div class="widget" id="pg-predict-widget">
      <div id="pg-predict-inputs"></div>
      <button class="btn btn-primary" id="pg-predict-btn" disabled>Πρόβλεψη</button>
      <div class="result-box" id="pg-predict-result" style="display:none"></div>
    </div>

    <div class="callout tip" style="margin-top:30px">
      <div class="callout-title">🎓 Συγχαρητήρια!</div>
      Έφτιαξες, εκπαίδευσες και χρησιμοποίησες ένα πραγματικό neural network. Από εδώ μπορείς:
      <ul style="margin-top:8px">
        <li>Να ανεβάσεις το δικό σου CSV (στήλη <code>label</code> = αυτό που θες να προβλέψεις)</li>
        <li>Να μάθεις Python + scikit-learn ή PyTorch για μεγαλύτερα μοντέλα</li>
        <li>Να ψάξεις datasets στο <code>kaggle.com</code> και να δοκιμάσεις δικά σου projects</li>
      </ul>
    </div>
  `,
  onMount: () => {
    if (window.PlaygroundController) {
      window.PlaygroundController.init();
    }
  }
}
];
