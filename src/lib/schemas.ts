import { z } from 'zod';

/* ── Project ── */

export const projectTagSchema = z.object({
  label: z.string().min(1, 'Tag label is required').max(30),
  color: z.string().min(1, 'Tag color is required').max(20),
});

export const projectSchema = z.object({
  slug: z
    .string()
    .min(1, 'Slug is required')
    .max(80)
    .regex(/^[a-z0-9-]+$/, 'Slug must be lowercase, numbers, and hyphens only'),
  title: z.string().min(1, 'Title is required').max(120),
  subtitle: z.string().min(1, 'Subtitle is required').max(200),
  description: z.string().min(10, 'Description must be at least 10 characters').max(1000),
  icon: z.string().min(1, 'Icon name is required').max(50),
  gradient: z.string().min(1, 'Gradient is required').max(100),
  codePreview: z.array(z.string()).default([]),
  badge: z.string().min(1, 'Badge is required').max(40),
  badgeGradient: z.string().min(1).max(100),
  githubUrl: z.string().url('Must be a valid URL'),
  liveUrl: z.string().url('Must be a valid URL').optional().or(z.literal('')),
  comingSoon: z.boolean().default(false),
  hidden: z.boolean().default(false),
  tags: z.array(projectTagSchema).min(1, 'At least one tag is required'),
  secondBadge: z.string().max(40).optional().or(z.literal('')),
  secondBadgeColor: z.string().max(20).optional().or(z.literal('')),
  sortOrder: z.coerce.number().int().default(0),
});

export type ProjectFormData = z.infer<typeof projectSchema>;

/* ── Timeline ── */

export const timelineSchema = z.object({
  year: z.string().min(4, 'Year is required').max(10),
  title: z.string().min(1, 'Title is required').max(120),
  description: z.string().min(10, 'Description must be at least 10 characters').max(1000),
  color: z.string().min(1, 'Color is required').max(20),
  isCurrent: z.boolean().default(false),
  sortOrder: z.coerce.number().int().default(0),
});

export type TimelineFormData = z.infer<typeof timelineSchema>;

/* ── Skill ── */

export const skillSchema = z.object({
  name: z.string().min(1, 'Name is required').max(60),
  detail: z.string().min(1, 'Detail is required').max(200),
  level: z.coerce.number().int().min(1).max(4).default(2),
  category: z.string().min(1, 'Category is required').max(40),
  icon: z.string().min(1, 'Icon is required').max(50),
  color: z.string().min(1, 'Color is required').max(30),
  sortOrder: z.coerce.number().int().default(0),
});

export type SkillFormData = z.infer<typeof skillSchema>;
