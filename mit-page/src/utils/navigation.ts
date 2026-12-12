export const FULL_PAGE_HASHES = new Set([
  '#acerca',
  '#servicio-refrigeracion',
  '#refrigeracion',
  '#servicio-sistemas',
  '#sistemas-informaticos',
  '#sistemas',
  '#servicio-electricidad',
  '#electricidad',
  '#privacidad',
  '#terminos',
]);

export function isFullPageHash(hash: string): boolean {
  return FULL_PAGE_HASHES.has(hash);
}

export function scrollToSection(sectionId: string, headerOffset = 90): void {
  if (!sectionId || sectionId === 'inicio') {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }

  const element = document.getElementById(sectionId);
  if (element) {
    const elementPosition = element.getBoundingClientRect().top;
    const offsetPosition = elementPosition + window.scrollY - headerOffset;
    window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
  }
}

export function navigateToSection(
  e: React.MouseEvent<HTMLElement> | null,
  targetId: string,
): void {
  if (e) {
    e.preventDefault();
  }

  const nextHash = `#${targetId}`;
  const currentlyOnFullPage = isFullPageHash(window.location.hash);

  if (nextHash === '#inicio') {
    window.location.hash = '#inicio';
    if (!currentlyOnFullPage) {
      scrollToSection('inicio');
    }
    return;
  }

  if (FULL_PAGE_HASHES.has(nextHash)) {
    window.location.hash = nextHash;
    return;
  }

  if (currentlyOnFullPage) {
    window.location.hash = nextHash;
    return;
  }

  if (window.location.hash !== nextHash) {
    window.location.hash = nextHash;
  } else {
    scrollToSection(targetId);
  }
}
