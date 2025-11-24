import { Logo } from "@/components/Logo";

const χαρακτηριστικά = [
  {
    τίτλος: "Βιοφωτονική Γραφή",
    περιγραφή:
      "Οργανικές προτάσεις καλλιεργούνται από προγνωστικά μοντέλα που προσαρμόζονται σε κάθε φωνή και αφήγηση."
  },
  {
    τίτλος: "Φύλλωμα Χρωματισμού",
    περιγραφή:
      "Προσαρμοστικός χρωματικός τόνος που διατηρεί οπτική συνέπεια σε κάθε κομμάτι περιεχομένου για ψηφιακά και έντυπα μέσα."
  },
  {
    τίτλος: "Κυκλική Οικολογία",
    περιγραφή:
      "Κύκλος μάθησης που ανατροφοδοτείται από αναγνώστες ώστε το περιεχόμενο να αναπτύσσεται και να ανανεώνεται με βιωσιμότητα."
  }
];

const μετρικές = [
  { τιμή: "94%", ετικέτα: "Συναισθηματικός συντονισμός" },
  { τιμή: "28′", ετικέτα: "Μέσος χρόνος έμπνευσης" },
  { τιμή: "12 χιλ.", ετικέτα: "Κλωστοί δημιουργοί" }
];

const στάδια = [
  {
    τίτλος: "Ρίζες Τόνου",
    κείμενο:
      "Ανάλυση ύφους, ρυθμού και λεξιλογίου ώστε να χαρτογραφηθεί το μοναδικό αποτύπωμα γραφής του δημιουργού."
  },
  {
    τίτλος: "Φωτεινό Θόλο",
    κείμενο:
      "Σύνθεση προσχεδίων με πολλαπλές εκδοχές που παλλονται μέσα σε ζωηρό χρώμα και κίνηση νοημάτων."
  },
  {
    τίτλος: "Καρπός Κειμένου",
    κείμενο:
      "Αυτόματη τελείωση, ανάδειξη αναλογιών και ενοποίηση με εικονογραφία για πλήρες εκδοτικό αποτέλεσμα."
  }
];

export default function Page() {
  return (
    <main>
      <div className="gradient-ring" />
      <section
        style={{
          position: "relative",
          padding: "4.5rem 1.5rem 3.5rem",
          maxWidth: "1200px",
          margin: "0 auto"
        }}
      >
        <nav
          aria-label="Κύρια πλοήγηση"
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "2rem",
            position: "relative",
            zIndex: 1,
            marginBottom: "3rem"
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
            <Logo size={52} />
            <div>
              <span
                style={{
                  fontSize: "1.6rem",
                  fontWeight: 600,
                  letterSpacing: "0.12em",
                  color: "var(--accent-1)"
                }}
              >
                Φωτοσύνθεση
              </span>
              <p
                style={{
                  margin: 0,
                  color: "rgba(193, 255, 217, 0.7)",
                  fontSize: "0.95rem"
                }}
              >
                Τεχνητή αφήγηση με χλωροφύλλη
              </p>
            </div>
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "1rem"
            }}
          >
            <div className="pill">Νέφος Σπουδής</div>
            <button className="cta-button secondary">Ζωντανό Δείγμα</button>
            <button className="cta-button primary">Έναρξη Άνθησης</button>
          </div>
        </nav>

        <header
          className="glass"
          style={{
            padding: "4.5rem 4rem",
            borderRadius: "2.8rem",
            position: "relative",
            overflow: "hidden"
          }}
        >
          <div
            style={{
              position: "absolute",
              top: "-30%",
              right: "-20%",
              width: "400px",
              height: "400px",
              background: "radial-gradient(circle, rgba(98,255,142,0.35), transparent 70%)",
              filter: "blur(40px)"
            }}
          />
          <div style={{ maxWidth: "620px", position: "relative", zIndex: 1 }}>
            <h1
              style={{
                fontSize: "clamp(2.8rem, 6vw, 4.4rem)",
                lineHeight: 1.05,
                margin: "0 0 1.2rem",
                color: "var(--accent-2)",
                textShadow: "0 12px 35px rgba(0, 0, 0, 0.45)"
              }}
            >
              Φωτοσύνθεση κειμένων που αναπνέουν και μεταγγίζουν νόημα.
            </h1>
            <p
              style={{
                fontSize: "1.15rem",
                lineHeight: 1.8,
                margin: "0 0 2.6rem",
                color: "rgba(193, 255, 217, 0.72)"
              }}
            >
              Συνδυασμός τεχνητής νοημοσύνης και βιομιμητικής αισθητικής για να
              καλλιεργηθούν άρθρα, ποιήματα και εκστρατείες που αντανακλούν
              φυσική ζωτικότητα.
            </p>
            <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
              <button className="cta-button primary">Σπορά Ιδεών</button>
              <button className="cta-button secondary">Αναπνοή Περιεχομένου</button>
            </div>
          </div>
        </header>
      </section>

      <section
        style={{
          padding: "2rem 1.5rem 4rem",
          maxWidth: "1200px",
          margin: "0 auto"
        }}
      >
        <h2 className="section-title">Χρωματικό Θερμοκήπιο</h2>
        <p className="section-sub">
          Παλέτα εμπνευσμένη από φωτεινά φύλλα, σκιάδες δάσους και ζωντανές
          αντανακλάσεις υγρής αυγής, για εμπειρία που ξεκουράζει τα μάτια και
          ενεργοποιεί τη σκέψη.
        </p>
        <div
          style={{
            display: "grid",
            gap: "1.4rem",
            marginTop: "2.2rem"
          }}
        >
          {[
            { τόνος: "Άνθος Νερού", χρώμα: "#62FF8E" },
            { τόνος: "Σκιά Δάσους", χρώμα: "#0B2F24" },
            { τόνος: "Αύρα Λίμνης", χρώμα: "#89FFBD" },
            { τόνος: "Νέφος Χλωροφύλλης", χρώμα: "#1F5A43" }
          ].map((στοιχείο) => (
            <div
              key={στοιχείο.χρώμα}
              className="glass"
              style={{
                borderRadius: "1.6rem",
                padding: "1.2rem 1.4rem",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between"
              }}
            >
              <div
                style={{
                  width: "64px",
                  height: "64px",
                  borderRadius: "1.2rem",
                  background: στοιχείο.χρώμα,
                  boxShadow: `0 15px 35px ${στοιχείο.χρώμα}40`
                }}
              />
              <div style={{ textAlign: "right" }}>
                <div
                  style={{
                    fontSize: "1.1rem",
                    fontWeight: 600,
                    color: "var(--accent-1)"
                  }}
                >
                  {στοιχείο.τόνος}
                </div>
                <div style={{ color: "rgba(193,255,217,0.6)", fontSize: "0.95rem" }}>
                  {στοιχείο.χρώμα}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section
        style={{
          padding: "0 1.5rem 4.5rem",
          maxWidth: "1200px",
          margin: "0 auto"
        }}
      >
        <h2 className="section-title">Οικολογία Δημιουργίας</h2>
        <p className="section-sub">
          Κάθε σύστημα λειτουργεί όπως ένας ζωντανός βιοτόπος: συλλέγει φως,
          αποθηκεύει ενέργεια, επιστρέφει οξυγόνο στο δημιουργικό οικοσύστημα.
        </p>
        <div className="feature-grid">
          {χαρακτηριστικά.map((στοιχείο) => (
            <article key={στοιχείο.τίτλος} className="feature-card glass">
              <h3>{στοιχείο.τίτλος}</h3>
              <p>{στοιχείο.περιγραφή}</p>
            </article>
          ))}
        </div>

        <div className="metrics">
          {μετρικές.map((μέτρηση) => (
            <div key={μέτρηση.ετικέτα} className="metric-card">
              <div className="metric-value">{μέτρηση.τιμή}</div>
              <div style={{ color: "rgba(193,255,217,0.6)", fontSize: "0.95rem" }}>
                {μέτρηση.ετικέτα}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section
        style={{
          padding: "0 1.5rem 4.5rem",
          maxWidth: "950px",
          margin: "0 auto"
        }}
      >
        <h2 className="section-title">Κύκλος Ανάσας</h2>
        <p className="section-sub">
          Από τον σπόρο της ιδέας μέχρι την εκδοχή που ακτινοβολεί, ο κύκλος
          εργασίας παραμένει ευέλικτος και απλός.
        </p>
        <div className="timeline">
          {στάδια.map((βήμα) => (
            <div key={βήμα.τίτλος} className="timeline-step">
              <h4>{βήμα.τίτλος}</h4>
              <p>{βήμα.κείμενο}</p>
            </div>
          ))}
        </div>
      </section>

      <section
        style={{
          padding: "0 1.5rem 5rem",
          maxWidth: "900px",
          margin: "0 auto"
        }}
      >
        <div
          className="glass"
          style={{
            padding: "3rem",
            borderRadius: "2rem",
            textAlign: "center"
          }}
        >
          <h2
            style={{
              fontSize: "clamp(2.4rem, 6vw, 3.4rem)",
              margin: "0 0 1rem",
              color: "var(--accent-1)"
            }}
          >
            Ενέργεια γραφής χωρίς όρια.
          </h2>
          <p
            style={{
              fontSize: "1.1rem",
              lineHeight: 1.8,
              margin: "0 0 2rem",
              color: "rgba(193,255,217,0.7)"
            }}
          >
            Χρησιμοποίησε το σύστημα για να αποστάξεις έννοιες, να ποτίσεις
            χαρακτήρες και να συλλέξεις καρπούς που αγγίζουν καρδιές.
          </p>
          <button className="cta-button primary">Καλλιέργεια Τώρα</button>
        </div>
      </section>

      <footer>© Φωτοσύνθεση — Ροή λέξεων με πράσινη σπείρα.</footer>
    </main>
  );
}
