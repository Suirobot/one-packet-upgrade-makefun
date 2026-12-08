// One Packet, One Genius Upgrade — entrypoint.
// Writes one vivid sentence (at most 180 characters) naming the
// single best real-world upgrade that turns a packet of instant
// noodles into a restaurant-grade bowl, to /output/entry.txt.
// Competition: u-bryanphan-one-packet-one-genius-upgrade-81ecf7d8
// (make.fun, account @bangjacky). The sentence is assembled from
// beats below, so the technique, the sensory payoff and the
// deadpan verdict stay apart and can be tuned independently.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUT = "/output/entry.txt";

// The sentence, beat by beat: the upgrade first — toast the dry
// noodle cake in a dry pan before it ever meets water, the trick
// Spanish cooks use on fideos — then what it does to the bowl
// (amber broth, strands that keep their spring), then the verdict
// a food writer would land on: it tastes slow-cooked, not
// instant. Revision 2 tightened every beat to fit the 180 cap
// without losing a sense: "hazelnut-scented" carries the aroma
// in one word, and the broth beat drops its article so the three
// payoffs land in parallel.
const PARTS = [
  "Toast the dry noodle cake in a dry pan till nut-brown and hazelnut-scented, then boil:",
  "broth turns amber, strands keep their spring,",
  "and the bowl tastes slow-cooked, not instant.",
];
const LINE = PARTS.join(" ");

// The cap from the competition brief, enforced before anything is
// written, so an over-long edit fails loudly here instead of at
// the judge. The gate counts characters of UTF-8 text, so the
// byte length is checked too: a line of multibyte characters
// could pass on chars and still be the wrong size on the wire.
const CAP = 180;
if (LINE.length < 1 || LINE.length > CAP) {
  throw new Error(`entry is ${LINE.length} chars; cap is ${CAP}`);
}
if (Buffer.byteLength(LINE, "utf8") > CAP) {
  throw new Error(`entry is ${Buffer.byteLength(LINE, "utf8")} bytes; cap is ${CAP}`);
}

function main(): void {
  mkdirSync(dirname(OUT), { recursive: true });
  writeFileSync(OUT, LINE, "utf8");
  console.log(`wrote ${LINE.length} chars to ${OUT}`);
}

main();
