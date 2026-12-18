/**
 * Renders a website check into a CheckResults.astro block. Shared by the
 * check page and the homepage hero, so both show the same measurement the
 * same way. Values that come from Google are escaped before they reach
 * innerHTML; labels come from our own data files.
 */
import { band, escapeHtml, type CheckResult } from '@/scripts/websiteCheck';

/** The check strings from the data files, plus locale and studio email. */
export type CheckStrings = Record<string, any>;

const CATS = ['performance', 'accessibility', 'bestPractices', 'seo'] as const;

function ring(score: number | null, label: string, strings: CheckStrings) {
  const b = band(score);
  const circumference = 2 * Math.PI * 26;
  // An unmeasured score draws an empty ring and a dash, not a red zero.
  const offset = circumference * (1 - (score ?? 0) / 100);
  return `
    <div class="score score--${b}">
      <svg viewBox="0 0 60 60" aria-hidden="true">
        <circle class="score__track" cx="30" cy="30" r="26"></circle>
        <circle class="score__value" cx="30" cy="30" r="26"
          stroke-dasharray="${circumference}" stroke-dashoffset="${offset}"></circle>
      </svg>
      <span class="score__num">${score ?? '–'}</span>
      <span class="score__label">${label}</span>
      <span class="score__band">${strings.scale[b]}</span>
    </div>`;
}

export function fillResults(root: HTMLElement, r: CheckResult, strings: CheckStrings) {
  const slot = (name: string) => root.querySelector<HTMLElement>(`[data-r="${name}"]`)!;

  slot('url').textContent = r.finalUrl;

  slot('scores').innerHTML = CATS.map((key) => ring(r.scores[key], strings.categories[key], strings)).join('');

  slot('vitals').innerHTML = r.vitals
    .map(
      (v) => `
      <div class="vital vital--${band(v.score === null ? null : Math.round(v.score * 100))}">
        <dt class="vital__label">${strings.vitals[v.id]}</dt>
        <dd class="vital__value">${escapeHtml(v.display)}</dd>
      </div>`
    )
    .join('');

  slot('opps').innerHTML = r.opportunities.length
    ? r.opportunities
        .map(
          (o) => `
          <li class="opp">
            <span class="opp__title">${escapeHtml(o.title)}</span>
            <span class="opp__saving">${(o.savingsMs / 1000).toLocaleString(strings.locale, { minimumFractionDigits: 1, maximumFractionDigits: 1 })} s ${strings.savingsLabel}</span>
          </li>`
        )
        .join('')
    : // "No major issues" under a red ring would contradict the measurement.
      `<li class="opp opp--none">${
        (r.scores.performance ?? 0) >= 90 ? strings.opportunitiesNone : strings.opportunitiesNoStandout
      }</li>`;

  root.hidden = false;
}

/**
 * A failed check still has to convert: the recovery is a prefilled email
 * carrying the address the visitor already typed.
 */
export function errorMailto(typed: string, strings: CheckStrings) {
  return `mailto:${strings.email}?subject=${encodeURIComponent(strings.errorSubject)}${
    typed ? `&body=${encodeURIComponent(typed)}` : ''
  }`;
}
