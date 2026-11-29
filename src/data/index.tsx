import React from "react";
import { Video01Composition, Video01Vignette } from "./videos/01-pourquoi-tu-verifies-ton-telephone";
import { Video02Composition, Video02Vignette } from "./videos/02-souvenirs-genants-la-nuit";
import { Video03Composition, Video03Vignette } from "./videos/03-silence-genant";
import { Video04Composition, Video04Vignette } from "./videos/04-black-friday-peur-de-rater";
import { Video05Composition, Video05Vignette } from "./videos/05-noel-moral-en-baisse";

/**
 * Liste des vidéos du projet. Chaque vidéo est un fichier dans src/data/videos/
 * nommé NN-sujet-en-clair.tsx, avec ses composants VideoNNComposition et VideoNNVignette.
 */
export const Videos: React.FC = () => (
  <>
    <Video01Composition />
    <Video01Vignette />
    <Video02Composition />
    <Video02Vignette />
    <Video03Composition />
    <Video03Vignette />
    <Video04Composition />
    <Video04Vignette />
    <Video05Composition />
    <Video05Vignette />
  </>
);