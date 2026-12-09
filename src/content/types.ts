/**
 * CMS-ready structured content contracts for Pune Shahar Ganit Adhyapak Sangh.
 *
 * Strict Editorial Governance:
 * - Every institutional record carries explicit `scope` ('pune' | 'mgam') so
 *   Pune Sangh information is never conflated with state-level MGAM records.
 * - Every record carries `status` ('verified' | 'unpublished'). Public views
 *   render ONLY `status === 'verified'` records.
 */

export type ContentScope = 'pune' | 'mgam';
export type PublishStatus = 'verified' | 'unpublished';

export interface RouteNavItem {
  id: string;
  indexMarathi: string;
  path: string;
  labelMarathi: string;
  shortHeaderLabel?: string;
  inPrimaryHeader: boolean;
  pageTitleMarathi: string;
  metaDescriptionMarathi: string;
  editorialSubtitleMarathi: string;
}

export interface VerifiedAimItem {
  id: string;
  scope: ContentScope;
  status: PublishStatus;
  sourceUrl: string;
  textMarathi: string;
}

export interface TimelineMilestone {
  id: string;
  yearMarathi: string;
  titleMarathi: string;
  descriptionMarathi: string;
  scope: ContentScope;
  status: PublishStatus;
  sourceUrl?: string;
}

export interface GalleryPhoto {
  id: string;
  src: string;
  width: number;
  height: number;
  altMarathi: string;
  captionMarathi: string;
  eventTitleMarathi: string;
  category: 'adhiveshan' | 'sabha' | 'gungourav';
  categoryLabelMarathi: string;
  scope: ContentScope;
  attributionMarathi: string;
  yearMarathi?: string;
  status: PublishStatus;
}

export interface ActivityEntry {
  id: string;
  titleMarathi: string;
  categoryMarathi: string;
  descriptionMarathi: string;
  organisingBodyMarathi: string;
  scope: ContentScope;
  dateMarathi?: string;
  locationMarathi?: string;
  photoId?: string;
  externalUrl?: string;
  externalLabelMarathi?: string;
  status: PublishStatus;
}

export interface ExamProgram {
  id: string;
  indexMarathi: string;
  nameMarathi: string;
  levelLabelMarathi: string;
  targetClassesMarathi: string;
  schedulePatternMarathi: string;
  formatMarathi: string;
  mediumsMarathi?: string;
  descriptionMarathi: string;
  publicationsMarathi?: string[];
  organisingNoteMarathi: string;
  scope: ContentScope;
  sourceUrl: string;
  status: PublishStatus;
}

export interface ExamFaqItem {
  id: string;
  questionMarathi: string;
  answerMarathi: string;
  scope: ContentScope;
  sourceUrl: string;
  status: PublishStatus;
}

export interface CommitteeMember {
  id: string;
  indexMarathi?: string;
  fullNameMarathi: string;
  designationMarathi: string;
  schoolMarathi?: string;
  divisionMarathi?: string;
  responsibilityMarathi?: string;
  tenureMarathi?: string;
  photoSrc?: string;
  scope: ContentScope;
  status: PublishStatus;
  sourceUrl?: string;
}

export interface AnnouncementEntry {
  id: string;
  titleMarathi: string;
  shortDescriptionMarathi: string;
  fullBodyMarathi: string[];
  publicationDateMarathi?: string;
  categoryMarathi: string;
  organisingBodyMarathi: string;
  scope: ContentScope;
  externalUrl?: string;
  externalLabelMarathi?: string;
  attachmentUrl?: string;
  attachmentLabelMarathi?: string;
  status: PublishStatus;
}

export interface ContactChannel {
  id: string;
  roleMarathi: string;
  personNameMarathi?: string;
  detailMarathi: string;
  timingsMarathi?: string;
  scope: ContentScope;
  status: PublishStatus;
  sourceUrl?: string;
}
