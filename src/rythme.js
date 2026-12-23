// Découpe le travail lourd en petits morceaux : entre deux, le téléphone peut répondre au doigt
let pause = () => new Promise(ok => setTimeout(ok));
export const respirer = () => pause();
export const rythmer = f => { pause = f; }; // la visite se prépare seulement quand le visiteur ne défile pas
