import React from "react";
import { Composition } from "remotion";
import { videoSchema } from "../schema";
import { Video } from "../../engine/Video";
import { calculateVideoMetadata, DEFAULT_FPS } from "../../engine/timing";

export const Video05Composition: React.FC = () => (
  <Composition
    id="05-noel-moral-en-baisse"
    component={Video}
    schema={videoSchema}
    width={1080}
    height={1920}
    fps={DEFAULT_FPS}
    durationInFrames={1}
    calculateMetadata={calculateVideoMetadata}
    defaultProps={{
      title: "Noël approche, et ton moral descend",
      style: {
        palettes: {
          cream: {
            bg: "#F3ECE0",
            fg: "#1C1A19",
            accent: "#E0485A",
            muted: "#A8A094",
            shadow: "#E0485A",
            screen: "#2A2622",
          },
          ink: {
            bg: "#1C1A19",
            fg: "#F3ECE0",
            accent: "#E0485A",
            muted: "#5E5850",
            shadow: "#E0485A",
            screen: "#2A2622",
          },
          accent: {
            bg: "#8FAE97",
            fg: "#1C1A19",
            accent: "#E0485A",
            muted: "#6F9179",
            shadow: "#E0485A",
            screen: "#2A2622",
          },
        },
        textSizes: {
          giant: 230,
          hook: 118,
          title: 88,
          body: 60,
          note: 34,
        },
        shadow: {
          dx: 8,
          dy: 7,
        },
        grain: 0.2,
        progressBar: false,
        riso: {
          wobble: 4,
          boil: true,
          speckle: true,
        },
        series: "",
      },
      script: [
        "Noël approche, et ton moral, lui, descend ? Partout, on te vend la même image : une table pleine, une famille unie, des rires. Mais cette image, beaucoup de gens ne l’ont pas.",
        "Il y a ceux qui fêtent seuls, loin, ou au travail. Ceux qui ont coupé les ponts avec une famille qui leur faisait du mal. Ceux qui n’aiment tout simplement pas les fêtes. Pour eux, chaque pub rappelle ce qui n’est pas là.",
        "Et décembre tombe mal : c’est la fin de l’année. Tu fais le bilan, ce que tu avais prévu, ce qui n’est pas arrivé. Pendant ce temps, sur ton écran, tout le monde a réussi son Noël. Tu compares tes coulisses… à leur vitrine.",
        "Le plus lourd, ce n’est peut-être pas Noël… c’est l’obligation d’être heureux à date fixe. Et toi, ton Noël, il ressemblerait à quoi, si personne ne regardait ?",
      ],
      shots: [{
        recipe: "scene",
        bg: "accent",
        duration: 3.24,
        text: "Noël approche, | et ton moral, | lui, descend ?",
        textStyle: "hook",
        kind: "advent",
        startAt: 0,
      }, {
        recipe: "words",
        bg: "ink",
        duration: 2.05,
        text: "Partout, | même | image.",
        enter: "slam",
        decor: "none",
        startAt: 3.24,
      }, {
        recipe: "motif",
        bg: "cream",
        duration: 3.12,
        text: "Une table pleine, | une famille unie, | des rires.",
        kind: "orbit",
        startAt: 5.29,
      }, {
        recipe: "scene",
        bg: "ink",
        duration: 2.24,
        text: "Mais cette image, | beaucoup de gens | ne l’ont pas.",
        kind: "garland",
        enter: "slam",
        startAt: 8.8,
      }, {
        recipe: "scene",
        bg: "cream",
        duration: 1.69,
        text: "Il y a ceux | qui fêtent *seuls*,",
        kind: "tabletop",
        enter: "wipe",
        startAt: 11.2,
      }, {
        recipe: "words",
        bg: "ink",
        duration: 0.31,
        text: "Loin,",
        enter: "slam",
        decor: "none",
        startAt: 12.34,
      }, {
        recipe: "words",
        bg: "accent",
        duration: 1,
        text: "ou au | travail.",
        enter: "slam",
        decor: "none",
        startAt: 12.65,
      }, {
        recipe: "scene",
        bg: "cream",
        duration: 1.84,
        text: "Ceux qui ont | coupé les *ponts*",
        kind: "paperchain",
        startAt: 14.2,
      }, {
        recipe: "scene",
        bg: "cream",
        duration: 2.23,
        text: "avec une famille | qui leur faisait | du mal.",
        kind: "paperchain",
        continued: true,
        startAt: 15.49,
      }, {
        recipe: "mascot",
        bg: "accent",
        duration: 2.76,
        text: "Ceux qui | n’aiment pas | les fêtes.",
        mood: "agace",
        startAt: 17.72,
      }, {
        recipe: "motif",
        bg: "ink",
        duration: 1.45,
        text: "Pour eux, | chaque pub | rappelle",
        kind: "ripples",
        startAt: 20.48,
      }, {
        recipe: "motif",
        bg: "ink",
        duration: 1.47,
        text: "ce qui n’est | pas là.",
        kind: "ripples",
        continued: true,
        startAt: 21.2,
      }, {
        recipe: "words",
        bg: "accent",
        duration: 1.04,
        text: "Décembre | tombe | mal.",
        enter: "wipe",
        decor: "none",
        startAt: 23.4,
      }, {
        recipe: "motif",
        bg: "cream",
        duration: 1.43,
        text: "C’est la fin | de l’année.",
        kind: "waves",
        frame: "close",
        startAt: 24.44,
      }, {
        recipe: "mascot",
        bg: "ink",
        duration: 1,
        text: "Tu fais | le *bilan*,",
        mood: "perplexe",
        position: "bottom",
        startAt: 25.87,
      }, {
        recipe: "scene",
        bg: "cream",
        duration: 1.69,
        text: "ce que tu avais | prévu,",
        kind: "checklist",
        startAt: 26.87,
      }, {
        recipe: "scene",
        bg: "cream",
        duration: 1.2,
        text: "ce qui n’est | pas arrivé.",
        kind: "checklist",
        continued: true,
        startAt: 28.56,
      }, {
        recipe: "phone",
        bg: "accent",
        duration: 2.23,
        text: "Pendant ce temps, | sur ton écran,",
        textStyle: "title",
        screen: "on",
        notify: true,
        sfx: "buzz",
        startAt: 29.76,
      }, {
        recipe: "phoneRow",
        bg: "ink",
        duration: 1.91,
        text: "tout le monde | a *réussi* | son Noël.",
        count: 4,
        startAt: 31.99,
      }, {
        recipe: "scene",
        bg: "cream",
        duration: 1.59,
        text: "Tu compares | tes coulisses…",
        kind: "polaroid",
        enter: "slide",
        sfx: "whoosh",
        startAt: 33.9,
      }, {
        recipe: "scene",
        bg: "cream",
        duration: 1,
        text: "… à leur *vitrine*.",
        kind: "polaroid",
        continued: true,
        startAt: 35.49,
      }, {
        recipe: "scene",
        bg: "ink",
        duration: 2.87,
        text: "Le plus lourd, | ce n’est peut-être | pas Noël…",
        kind: "heart",
        frame: "close",
        enter: "rise",
        startAt: 36.49,
      }, {
        recipe: "words",
        bg: "accent",
        duration: 1.85,
        text: "L’obligation | d’être | heureux",
        textStyle: "term",
        camera: "punch",
        decor: "none",
        startAt: 39.36,
      }, {
        recipe: "counter",
        bg: "ink",
        duration: 1.4,
        text: "à date fixe.",
        from: 1,
        to: 25,
        suffix: " déc.",
        enter: "slam",
        startAt: 41.21,
      }, {
        recipe: "mascot",
        bg: "cream",
        duration: 2.66,
        text: "Et toi, ton Noël, | il ressemblerait | à quoi,",
        mood: "reveur",
        position: "bottom",
        enter: "fade",
        startAt: 42.61,
      }, {
        recipe: "scene",
        bg: "ink",
        duration: 3.5,
        text: "si personne | ne *regardait* ?",
        kind: "tree",
        enter: "fade",
        camera: "still",
        startAt: 45.27,
      }],
      audio: {
        src: "voix/05-noel-moral-en-baisse.wav",
      },
    }}
  />
);

export const Video05Vignette: React.FC = () => (
  <Composition
    id="05-noel-moral-en-baisse-vignette"
    component={Video}
    schema={videoSchema}
    width={1080}
    height={1920}
    fps={DEFAULT_FPS}
    durationInFrames={1}
    calculateMetadata={calculateVideoMetadata}
    defaultProps={{
      title: "Noël approche, et ton moral descend",
      style: {
        palettes: {
          cream: { bg: "#F3ECE0", fg: "#1C1A19", accent: "#E0485A", muted: "#A8A094", shadow: "#E0485A", screen: "#2A2622" },
          ink: { bg: "#1C1A19", fg: "#F3ECE0", accent: "#E0485A", muted: "#5E5850", shadow: "#E0485A", screen: "#2A2622" },
          accent: { bg: "#8FAE97", fg: "#1C1A19", accent: "#E0485A", muted: "#6F9179", shadow: "#E0485A", screen: "#2A2622" },
        },
        textSizes: { giant: 230, hook: 118, title: 88, body: 60, note: 34 },
        shadow: { dx: 8, dy: 7 },
        grain: 0.2,
        progressBar: false,
        riso: { wobble: 4, boil: true, speckle: true },
        series: "",
        textTop: 340,
      },
      shots: [
        /* 0 */ { recipe: "mascot", bg: "ink", duration: 2, text: "Pourquoi Noël te rend triste alors que tout le monde a l’air heureux\u00A0?", textStyle: "title", textPos: "top", mood: "perplexe", size: "large", position: "center" },
      ],
    }}
  />
);
