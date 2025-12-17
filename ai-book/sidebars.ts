import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

/**
 * Creating a sidebar enables you to:
 - create an ordered group of docs
 - render a sidebar for each doc of that group
 - provide next/previous navigation

 The sidebars can be generated from the filesystem, or explicitly defined here.

 Create as many sidebars as you want.
 */
const sidebars: SidebarsConfig = {
  textbookSidebar: [
    {
      type: 'category',
      label: 'Physical AI & Humanoid Robotics',
      collapsible: true,
      collapsed: false,
      items: [
        {
          type: 'doc',
          id: 'intro',
          label: 'Introduction',
        },
        {
          type: 'category',
          label: 'Core Concepts',
          collapsible: true,
          collapsed: false,
          items: [
            {
              type: 'doc',
              id: 'chapter-1',
              label: 'Getting Started',
            },
            {
              type: 'doc',
              id: 'chapter-2',
              label: 'Core Concepts',
            },
            {
              type: 'doc',
              id: 'chapter-3',
              label: 'Sensor Integration',
            },
          ],
        },
        {
          type: 'category',
          label: 'Advanced Topics',
          collapsible: true,
          collapsed: false,
          items: [
            {
              type: 'doc',
              id: 'chapter-4',
              label: 'Control Systems',
            },
            {
              type: 'doc',
              id: 'chapter-5',
              label: 'Learning Algorithms',
            },
            {
              type: 'doc',
              id: 'chapter-6',
              label: 'Locomotion',
            },
            {
              type: 'doc',
              id: 'chapter-7',
              label: 'Manipulation',
            },
            {
              type: 'doc',
              id: 'chapter-8',
              label: 'Perception and Cognition',
            },
            {
              type: 'doc',
              id: 'chapter-9',
              label: 'System Integration',
            },
          ],
        },
      ],
    },
  ],
};

export default sidebars;
