import type { CSSProperties, ReactNode } from "react";
import { Children, Fragment, cloneElement, isValidElement } from "react";

const matiasInstitutionalUrl =
  "https://cinvestav.mx/investigacion/directorio-de-investigacion/jose-matias-alvarado-mentado";
const anaLorenaInstitutionalUrl =
  "https://www.cinvestav.mx/investigacion/directorio-de-investigacion/ana-lorena-gutierrez-escolano";
const joseVazquezInstitutionalUrl =
  "https://www.cinvestav.mx/zacatenco/farmacologia/conocimiento/directorio-de-investigacion/jose-vazquez-prado";
const leopoldoInstitutionalUrl =
  "https://ccc.inaoep.mx/directorio-de-investigadores-y-personal/investigadores/leopoldo-altamirano-robles";

type SpeakerLinkConfig = {
  href: string;
  variants: string[];
};

const speakerLinkConfigs: SpeakerLinkConfig[] = [
  {
    href: "https://www.linkedin.com/in/alfonsorojas/",
    variants: [
      "Dr. Alfonso Rojas Domínguez",
      "Alfonso Rojas Domínguez",
      "Dr. Alfonso Rojas Dominguez",
      "Alfonso Rojas Dominguez",
      "Dr. Alfonso Rojas",
      "Alfonso Rojas",
    ],
  },
  {
    href: "https://www.linkedin.com/in/irvingumartinez/",
    variants: [
      "Dr. Irving Ulises Martínez Vargas",
      "Irving Ulises Martínez Vargas",
      "Dr. Irving Ulises Martinez Vargas",
      "Irving Ulises Martinez Vargas",
      "Dr. Irving Martínez Vargas",
      "Irving Martínez Vargas",
      "Dr. Irving Martinez Vargas",
      "Irving Martinez Vargas",
      "Irving U. Martínez Vargas",
      "Irving U Martínez Vargas",
    ],
  },
  {
    href: anaLorenaInstitutionalUrl,
    variants: [
      "Dra. Ana Lorena Gutiérrez Escolano",
      "Ana Lorena Gutiérrez Escolano",
      "Dra. Ana Lorena Gutierrez Escolano",
      "Ana Lorena Gutierrez Escolano",
      "Dra. Ana Lorena Gutiérrez",
      "Ana Lorena Gutiérrez",
    ],
  },
  {
    href: "https://witcom.upiita.ipn.mx/PastEditions/2024/speaker-9.html",
    variants: [
      "Dr. Ricardo Menchaca Méndez",
      "Ricardo Menchaca Méndez",
      "Dr. Ricardo Menchaca Mendez",
      "Ricardo Menchaca Mendez",
      "Dr. Ricardo Menchaca",
      "Ricardo Menchaca",
    ],
  },
  {
    href: "https://www.cic.ipn.mx/views/investigation/ricardo-barron-fernandez.php",
    variants: [
      "Dr. Ricardo Barrón Fernández",
      "Ricardo Barrón Fernández",
      "Dr. Ricardo Barrón Fernandez",
      "Ricardo Barrón Fernandez",
      "Dr. Ricardo Barrón",
      "Ricardo Barrón",
      "Ricardo Barron",
    ],
  },
  {
    href: "https://centromedicoabc.com/medico/lourdes-noemi-santos-aragon/",
    variants: [
      "Dra. Lourdes Noemí Santos Aragón",
      "Lourdes Noemí Santos Aragón",
      "Dra. Lourdes Noemi Santos Aragon",
      "Lourdes Noemi Santos Aragon",
      "Dra. Lourdes Noemí Santos",
      "Lourdes Noemí Santos",
      "Lourdes Noemi Santos",
    ],
  },
  {
    href: "https://proyectosrym.cic.ipn.mx/yalja/",
    variants: [
      "Dr. Jesús Yaljá Montiel Pérez",
      "Jesús Yaljá Montiel Pérez",
      "Dr. Jesus Yalja Montiel Perez",
      "Jesus Yalja Montiel Perez",
      "Dr. Jesús Yaljá Montiel",
      "Jesús Yaljá Montiel",
      "Jesus Yalja Montiel",
    ],
  },
  {
    href: "https://www.ugto.mx/campusgto/dcea/departamentos?layout=edit&id=77",
    variants: [
      "Dr. Andrés Espinal Jiménez",
      "Andrés Espinal Jiménez",
      "Dr. Andres Espinal Jiménez",
      "Andres Espinal Jiménez",
      "Dr. Andrés Espinal",
      "Andrés Espinal",
      "Andres Espinal",
    ],
  },
  {
    href: matiasInstitutionalUrl,
    variants: [
      "Dr. José Matías Alvarado Mentado",
      "José Matías Alvarado Mentado",
      "Matías Alvarado Mentado",
      "Matías Alvarado",
    ],
  },
  {
    href: joseVazquezInstitutionalUrl,
    variants: ["Dr. José Vázquez Prado", "José Vázquez Prado"],
  },
  {
    href: leopoldoInstitutionalUrl,
    variants: ["Dr. Leopoldo Altamirano Robles", "Leopoldo Altamirano Robles"],
  },
];

const defaultLinkStyle: CSSProperties = {
  color: "inherit",
  textDecoration: "underline",
  textUnderlineOffset: "0.12em",
};

const variantEntries = speakerLinkConfigs
  .flatMap((config) => config.variants.map((variant) => ({ variant, href: config.href })))
  .sort((a, b) => b.variant.length - a.variant.length);

const escapedVariants = variantEntries.map(({ variant }) => escapeRegExp(variant));
const speakerRegex = new RegExp(`(${escapedVariants.join("|")})`, "g");
const variantToHref = new Map(variantEntries.map(({ variant, href }) => [variant, href]));

function escapeRegExp(value: string) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function renderLinkedText(text: string, linkStyle?: CSSProperties) {
  speakerRegex.lastIndex = 0;
  const matches = Array.from(text.matchAll(speakerRegex));

  if (matches.length === 0) {
    return text;
  }

  const parts: ReactNode[] = [];
  let lastIndex = 0;

  matches.forEach((match, index) => {
    const [fullMatch] = match;
    const start = match.index ?? 0;
    const href = variantToHref.get(fullMatch);

    if (start > lastIndex) {
      parts.push(text.slice(lastIndex, start));
    }

    if (href) {
      parts.push(
        <a
          key={`${fullMatch}-${start}-${index}`}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          style={linkStyle ?? defaultLinkStyle}
        >
          {fullMatch}
        </a>,
      );
    } else {
      parts.push(fullMatch);
    }

    lastIndex = start + fullMatch.length;
  });

  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex));
  }

  return parts;
}

export function linkifySpeakerContent(node: ReactNode, linkStyle?: CSSProperties): ReactNode {
  if (typeof node === "string") {
    return renderLinkedText(node, linkStyle);
  }

  if (Array.isArray(node)) {
    return node.map((child, index) => <Fragment key={index}>{linkifySpeakerContent(child, linkStyle)}</Fragment>);
  }

  if (!isValidElement(node)) {
    return node;
  }

  if (typeof node.type === "string" && node.type.toLowerCase() === "a") {
    return node;
  }

  const children = node.props.children;

  if (children === undefined) {
    return node;
  }

  const nextChildren = Children.map(children, (child) => linkifySpeakerContent(child, linkStyle));
  return cloneElement(node, undefined, nextChildren);
}

export function renderSpeakerLink(name: string, linkStyle?: CSSProperties) {
  return linkifySpeakerContent(name.trim(), linkStyle);
}
