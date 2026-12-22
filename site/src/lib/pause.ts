// The notice shown on every page while Ellery cannot code new cases. To take it down when
// docket reading works again, set PAUSE to null: the notice and the Open cases page's extra
// clause both go with it.

export interface Pause {
    /** The notice's short label. */
    label: string;
    /** What has stopped, in one sentence. */
    lead: string;
    /** Why, and what it means for the cases on the site. */
    detail: string;
    /** Added to the Open cases page's sentence that closed cases are on the board. */
    waiting: string;
}

/** Dated by the first nightly run that could read no docket, 14 December 2026. */
export const PAUSE: Pause | null = {
    label: "Paused",
    lead: "Ellery is not coding new cases at the moment.",
    detail:
        "The NTSB has moved its accident dockets to a new website, which does not accept " +
        "Ellery's automated requests, and there is no replacement API yet. Ellery has not been " +
        "able to read a docket since 14 December 2026. Cases that have closed since then are " +
        "waiting in a queue. The results already on this site are not affected.",
    waiting: "except those waiting while new cases are paused",
};
