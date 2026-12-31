// The Instagram reel of this site. Made with tools/reel/render.mjs
export default {
  url: 'index.html?film', hook: 'She said she felt lost\nso I coded this', hookTop: 14, bg: '#070d1c', split: .66, ready: w => !!w.site,
  music: { root: 50, scale: 'dorian', chords: [0, 3, 4, 0], bpm: 62, lead: 'piano', seed: 37, pad: .95, bass: true }, siteSound: .6,
  async play(r) {
    const s = r.win.site; s.again();
    r.code('lighthouse.js', `// the words are there all along\nconst seen = word =>\n  angle(word) - beam.angle < 0.1;\n\nbeam.turn(0.6);        // slowly`, 3.6); await r.wait(2.6); r.hideHook(); const p = [[.76, .02], [.64, .08], [.50, .12], [.34, .19], [.30, .32], [.26, .46], [.2, .52]], d = [];
    for (const [x, y] of p) d.push([r.W * x, r.H * y]); await r.drag([[r.W * .97, r.H * .06], ...d], r.short ? 5.6 : 8); await r.wait(.8);
    r.code('home.js', `beam.hold();\nboat.follow(beam);\nsky.write("I left the light on");`, 1.8); await r.wait(1.2);
    r.mark('finale'); s.come(); r.full(1.4); await r.wait(r.short ? 7 : 9);
    await r.note('Noor,', 'It does not matter how late.<br>I am awake.', 'Yours, Sam', r.short ? 2.8 : 3.8); await r.fade(.5);
  }
};
