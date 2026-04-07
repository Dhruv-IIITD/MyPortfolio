import { motion } from 'framer-motion';

export default function FooterSection() {
  return (
    <footer id="footer" className="border-t border-border/30 bg-card/30">
      {/* System shutdown label */}
      <div className="max-w-5xl mx-auto px-4 md:px-8 py-16 md:py-24">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="space-y-8"
        >
          {/* Large branding */}
          <div className="space-y-2">
            <div className="text-[10px] text-primary/40 tracking-[0.5em]">// SYSTEM SHUTDOWN</div>
            <h2 className="text-4xl md:text-6xl font-bold text-foreground/10 leading-none tracking-tighter">
              DHRUV SHARMA
            </h2>
          </div>

          {/* Contact grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 border-t border-border/30 pt-8">
            <div className="space-y-2">
              <div className="text-[10px] text-primary tracking-[0.3em]">CONTACT</div>
              <a
                href="mailto:dhruv22171@iiitd.ac.in"
                className="text-xs text-muted-foreground hover:text-primary transition-colors block"
              >
                dhruv22171@iiitd.ac.in
              </a>
            </div>

            <div className="space-y-2">
              <div className="text-[10px] text-primary tracking-[0.3em]">LINKS</div>
              <div className="flex flex-wrap gap-3">
                {['GitHub', 'LinkedIn', 'Codeforces'].map((l) => (
                  <a
                    key={l}
                    href="#"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-muted-foreground hover:text-primary transition-colors"
                  >
                    {l}
                  </a>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <div className="text-[10px] text-primary tracking-[0.3em]">INSTITUTION</div>
              <p className="text-xs text-muted-foreground">
                IIIT Delhi — B.Tech EVE
              </p>
              <p className="text-xs text-muted-foreground">
                Roll No. 2022171
              </p>
            </div>
          </div>

          {/* Hardware label style footer */}
          <div className="border border-border/30 px-4 py-3 mt-8 flex flex-col md:flex-row md:items-center justify-between gap-2">
            <span className="text-[9px] text-muted-foreground/50 tracking-wider">
              PROPERTY OF IIIT DELHI // SERIAL: 2022171 // REV: 2026.03.11
            </span>
            <span className="text-[9px] text-muted-foreground/30 tracking-wider">
              DECLARATION: INFORMATION VERIFIED AND ACCURATE
            </span>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}