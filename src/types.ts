/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  iconName: string; // Lucide icon name representation
  features: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  type: string;
  description: string;
  tags: string[];
  imageUrl: string;
  liveUrl?: string;
  clientName?: string;
}

export interface ContactInfo {
  email: string;
  whatsapp: string;
  fiverr: string;
  github?: string;
  linkedin?: string;
}
