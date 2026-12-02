/** Florida Permit Library: public types. Implementations are added as jurisdictions are published. */

export type County = "miami-dade" | "broward" | "palm-beach";

export interface SourceRef {
  /** The authority's own published URL. */
  url: string;
  /** ISO date the source was retrieved. */
  retrievedAt: string;
  /** SHA-256 of the retrieved bytes, when the source is a file. */
  sha256?: string;
}

export interface Jurisdiction {
  /** Stable identifier, e.g. "fl-miami-dade-unincorporated". */
  id: string;
  name: string;
  county: County;
  website: SourceRef;
}

/** Result of resolving a property to its permitting authority. Never a guess. */
export type JurisdictionResult =
  | { status: "resolved"; jurisdiction: Jurisdiction; source: SourceRef }
  | { status: "unresolved"; reason: string };
